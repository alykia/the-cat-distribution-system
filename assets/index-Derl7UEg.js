(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const Sl={home:"garden",meadow:"garden",manor:"gothic"},zd=.26;class Hd{constructor(){this.tracks=new Map,this.now="",this.muted=!1,this.started=!1}start(){this.started=!0,this.play(this.now||"home")}play(e){this.now=e;const t=Sl[e];if(!this.started||!t||this.tracks.has(t))return;const n=new Audio(`./music/${t}.mp3`);n.loop=!0,n.volume=0,this.tracks.set(t,n),n.play().catch(()=>this.tracks.delete(t))}update(e,t){for(const[n,i]of this.tracks){const r=!this.muted&&!t&&Sl[this.now]===n?zd:0;i.volume=Math.max(0,Math.min(1,i.volume+Math.sign(r-i.volume)*Math.min(Math.abs(r-i.volume),e*.22))),i.volume<.005&&r===0&&!i.paused?i.pause():r>0&&i.paused&&i.play().catch(()=>{})}}hush(){for(const e of this.tracks.values())e.pause()}}const Gd=.1,Vd={tap:[0,.08],confirm:[.1018,.7],place:[.8235,.138],pick:[.9833,.22],remove:[1.2251,.34],click:[1.5868,.22],deny:[1.8286,.34],page:[2.1904,.47],slide:[2.6822,.36],windup:[3.0639,.39],boing:[3.4757,.925],thwack:[4.4225,.185],rise:[4.6293,.97],fall:[5.6211,1.39],land:[7.0329,.62],spray:[7.6746,.57],stretch:[8.2664,.5],squeak:[8.7882,.65],cork:[9.4599,.295],glissDown:[9.7767,1.1],toy:[10.8985,.43],toyLow:[11.3503,.39],dryer:[11.762,.65],fwoomp:[12.4338,.465],blanket:[12.9206,.53],gust:[13.4724,1.07],warp:[14.5641,.77],printer:[15.3559,.48],printerStuck:[15.8577,.57],blip:[16.4495,.275],antenna:[16.7462,.74],wing:[17.508,.32],cloak:[17.8498,.41],clank:[18.2815,.59],harp:[18.8933,1.55],robot:[20.4651,.93],ghost:[21.4168,.93],bones:[22.3686,.59],magnet:[22.9804,.595],cardboard:[23.5972,.61],creak:[24.2289,.74],ufo:[24.9907,1.03],charger:[26.0425,.84],bonk:[26.9042,.365],splash:[27.291,1],whistleDown:[28.3128,2.45],xylo:[30.7846,1.1],chime:[31.9063,1.9],lose:[33.8281,1.4],party:[35.2499,.975],bigHarp:[36.2467,4]},Wd={kit5:[0,.44],kit11:[.49,.38],kit26:[.92,.53],kit33:[1.5,.61],kit46:[2.16,.47],kit49:[2.68,.54],kit38:[3.27,.56],kit43:[3.88,.39],kit48:[4.32,.37],kit16:[4.74,.72],kit34:[5.51,.84],kit35:[6.4,.78],yng1:[7.23,.73],yng3:[8.01,.73],yng5:[8.79,.78],big1:[9.62,.58],big2:[10.25,.52],big3:[10.82,.64]},bl=[{happy:[["kit5",1.06],["kit26",1.06],["kit33",1.04],["kit49",1.06],["kit11",1.1]],annoyed:[["kit43",1.05],["kit48",1.08],["kit38",1.08]],sad:[["kit34",1.04],["kit35",1.04]]},{happy:[["kit26",.82],["kit46",.88],["yng1",1.06],["yng3",.74],["big2",1.12]],annoyed:[["kit38",.82],["kit48",.84],["big1",1.14]],sad:[["kit16",.86],["kit35",.8]]},{happy:[["big3",.88],["big2",.86],["yng1",.86]],annoyed:[["big1",.86],["yng5",.82],["kit38",.64]],sad:[["big3",.76],["kit16",.66]]}];let wl="";function Xd(s,e){const t=bl[s]??bl[1],i=(e==="normal"?[...t.happy,...t.annoyed]:t[e]).filter(([l])=>l!==wl),[r,o]=i[Math.floor(Math.random()*i.length)];wl=r;const[a,c]=Wd[r];return{start:a,length:c,rate:o*(.97+Math.random()*.06)}}class qd{constructor(){this.ctx=null,this.master=null,this.muted=!1,this.volume=.9,this.lastPlay={},this.meows=null,this.meowFile=fetch("./sounds/meows.wav").then(e=>e.ok?e.arrayBuffer():null,()=>null),this.meowsReady=null,this.effects=null,this.effectsStart=0,this.effectsFile=fetch("./sounds/effects.aac").then(e=>e.ok?e.arrayBuffer():null,()=>null),this.speed=1,this.purrBuf=null,this.purrNow=null,this.noiseBuf=null}unlock(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.55*this.volume,this.master.connect(this.ctx.destination),this.meowsReady=this.loadMeows(this.ctx),this.loadEffects(this.ctx)}this.ctx.state==="suspended"&&this.ctx.resume()}setMuted(e){this.muted=e,this.master&&(this.master.gain.value=e?0:.55*this.volume)}setVolume(e){this.volume=e,this.setMuted(e<=.001)}async loadMeows(e){try{const t=await this.meowFile;t&&(this.meows=await e.decodeAudioData(t))}catch{}this.meowsReady=null}async loadEffects(e){try{const t=await this.effectsFile;if(!t)return;const n=await e.decodeAudioData(t),i=n.getChannelData(0).subarray(0,n.sampleRate).findIndex(r=>Math.abs(r)>.3);if(i<0)return;this.effectsStart=i/n.sampleRate+Gd,this.effects=n}catch{}}clip(e,t,n={}){if(!this.effects)return!1;const i=this.ctx,[r,o]=Vd[e],a=n.vary??.05,c=i.createBufferSource();c.buffer=this.effects,c.playbackRate.value=(n.rate??1)*(1+(this.speed-1)*.15)*(1-a+Math.random()*a*2);const l=i.createGain();return l.gain.value=t*(.92+Math.random()*.08),c.connect(l).connect(this.master),c.onended=()=>{c.disconnect(),l.disconnect()},c.start(i.currentTime+(n.delay??0)/this.speed,this.effectsStart+r,o),!0}ok(e,t){if(this.muted||!this.ctx||!this.master)return!1;const n=this.ctx.currentTime;return(this.lastPlay[e]??-1)>n-t?!1:(this.lastPlay[e]=n,!0)}meow(e=1,t="normal"){if(this.ok("meow",.12))if(this.meows)this.realMeow(this.meows,e,t);else if(this.meowsReady){const n=performance.now();this.meowsReady.then(()=>{this.meows&&!this.muted&&performance.now()-n<400&&this.realMeow(this.meows,e,t)})}else this.synthMeow(e,t)}realMeow(e,t,n){const i=this.ctx,{start:r,length:o,rate:a}=Xd(t,n),c=i.createBufferSource();c.buffer=e,c.playbackRate.value=a;const l=i.createGain();l.gain.value=.55,c.connect(l).connect(this.master),c.onended=()=>{c.disconnect(),l.disconnect()},c.start(0,r,o)}synthMeow(e,t){const n=this.ctx,i=n.currentTime,r=[760,560,400][e]*(.94+Math.random()*.12),o=t==="annoyed"?.32:t==="sad"?.6:.45,a=n.createOscillator();a.type="sawtooth";const c=n.createBiquadFilter(),l=n.createBiquadFilter();c.type="bandpass",l.type="bandpass",c.Q.value=6,l.Q.value=9;const h=n.createGain(),u=a.frequency;u.setValueAtTime(r*.85,i),t==="sad"?(u.linearRampToValueAtTime(r*1.05,i+o*.3),u.linearRampToValueAtTime(r*.6,i+o)):t==="happy"?(u.linearRampToValueAtTime(r*1.35,i+o*.45),u.linearRampToValueAtTime(r*1.05,i+o)):(u.linearRampToValueAtTime(r*1.2,i+o*.35),u.linearRampToValueAtTime(r*.78,i+o)),c.frequency.setValueAtTime(400,i),c.frequency.linearRampToValueAtTime(900,i+o*.3),c.frequency.linearRampToValueAtTime(650,i+o),l.frequency.setValueAtTime(1400,i),l.frequency.linearRampToValueAtTime(2300,i+o*.3),l.frequency.linearRampToValueAtTime(1e3,i+o),h.gain.setValueAtTime(1e-4,i),h.gain.exponentialRampToValueAtTime(.5,i+.05),h.gain.setValueAtTime(.5,i+o*.6),h.gain.exponentialRampToValueAtTime(1e-4,i+o),a.connect(c),a.connect(l),c.connect(h),l.connect(h),h.connect(this.master),a.onended=()=>{a.disconnect(),c.disconnect(),l.disconnect(),h.disconnect()},a.start(i),a.stop(i+o+.05)}mrrp(e=1){if(!this.ok("mrrp",.15))return;const t=this.ctx,n=t.currentTime,i=[520,400,300][e],r=t.createOscillator();r.type="triangle",r.frequency.setValueAtTime(i,n),r.frequency.linearRampToValueAtTime(i*1.5,n+.22);const o=t.createOscillator();o.frequency.value=28;const a=t.createGain();a.gain.value=.25;const c=t.createGain();c.gain.setValueAtTime(1e-4,n),c.gain.exponentialRampToValueAtTime(.35,n+.03),c.gain.exponentialRampToValueAtTime(1e-4,n+.26),o.connect(a).connect(c.gain),r.connect(c).connect(this.master),r.onended=()=>{r.disconnect(),o.disconnect(),a.disconnect(),c.disconnect()},r.start(n),o.start(n),r.stop(n+.3),o.stop(n+.3)}boop(){this.ok("boop",.06)&&(this.clip("confirm",.36,{vary:.02})||this.tone(520,.1,"sine",.3,780))}slide(){if(this.ok("slide",.08)){if(this.clip("slide",.42,{vary:.08})){this.tone(420,.18,"sine",.05,860);return}this.tone(380,.22,"sine",.16,900),this.noise(.18,.05,2500)}}windup(){this.ok("wind",.1)&&(this.clip("windup",.4,{rate:1.45})||this.tone(180,.28,"square",.05,420))}bop(){if(this.ok("bop",.08)){if(this.clip("boing",.72)){this.clip("thwack",.6),this.clip("rise",.2,{rate:1.45,delay:.06});return}this.noise(.06,.45,3e3),this.tone(160,.18,"sine",.5,55),this.tone(900,.06,"triangle",.15,500),this.tone(600,.5,"sine",.08,1300,.08)}}land(){this.ok("land",.06)&&(this.clip("land",.55)||(this.tone(180,.1,"sine",.3,90),this.noise(.06,.12,1200)))}paint(){this.ok("paint",.1)&&(this.clip("spray",.52)||(this.noise(.35,.25,6e3),this.tone(900,.12,"sine",.1,1400,.25)))}chonk(e=!1){if(this.ok("chonk",.1)&&!this.clip(e?"squeak":"stretch",e?.36:.5,{rate:e?1.1:1.35})){if(e){this.tone(300,.25,"square",.06,200),this.tone(200,.25,"square",.06,120,.2);return}this.tone(160,.45,"sine",.3,420),this.tone(320,.4,"triangle",.06,840)}}pop(e=0,t="blip"){!this.ctx||this.muted||this.clip(t,t==="cork"?.75:.5,{delay:e})||(this.noise(.05,.4,5e3,e),this.tone(900,.07,"sine",.3,200,e))}smol(e=!1){if(this.ok("smol",.1)&&!(e?this.clip("toyLow",.36):this.clip("glissDown",.42,{rate:1.8,vary:.02}))){if(e){this.tone(500,.12,"square",.05,380),this.tone(380,.16,"square",.05,300,.14);return}for(let t=0;t<3;t++)this.tone(1500-t*250,.1,"sawtooth",.05,500-t*80,t*.13);this.tone(900,.3,"sine",.15,1400,.4)}}squeeze(){!this.ctx||this.muted||this.clip("toy",.4,{rate:1.5})}fluff(){this.ok("fluff",.1)&&(this.clip("dryer",.36,{rate:1.15})||(this.noise(.45,.12,2200),this.tone(220,.4,"triangle",.04,260),this.noise(.18,.2,900,.42),this.tone(600,.2,"sine",.15,1100,.45)))}floof(){!this.ctx||this.muted||this.clip("fwoomp",.68)}fan(){this.ok("fan",.1)&&(this.clip("gust",.45)||(this.noise(.7,.14,1400),this.tone(120,.6,"triangle",.05,180),this.tone(500,.5,"sine",.06,900,.2)))}warp(e=!1){if(this.ok(e?"warpout":"warp",.05)&&!this.clip("warp",.45,{rate:e?1.4:1.05})){if(e){this.tone(300,.18,"sine",.18,1200),this.tone(600,.14,"triangle",.06,2e3,.05);return}this.tone(1200,.25,"sine",.18,200),this.tone(2e3,.2,"triangle",.05,400,.04)}}copy(){this.ok("copy",.1)&&(this.clip("printer",.4,{rate:1.3})||(this.tone(880,.07,"square",.06,void 0,0),this.tone(880,.07,"square",.06,void 0,.12),this.tone(700,.12,"sine",.2,1050,.3),this.tone(1050,.14,"sine",.2,1400,.42)))}jam(){this.ok("jam",.1)&&(this.clip("printerStuck",.36,{rate:.85})||(this.tone(220,.1,"square",.05),this.tone(180,.14,"square",.05,void 0,.14)))}dizzy(){this.ok("dizzy",.3)&&(this.clip("fall",.3,{rate:1.2})||this.tone(700,.6,"sine",.08,300))}home(e,t=!0){if(!this.ok("home",.05))return;const n=t?1:.78;switch(this.effects?e:""){case"basket":this.clip("cardboard",.5,{rate:n*1.3}),this.clip("blanket",.3,{rate:n*1.15,delay:.06});break;case"bed":this.clip("fwoomp",.6,{rate:n}),this.clip("blanket",.28,{rate:n,delay:.16});break;case"ufo":this.clip("ufo",.55,{rate:n}),this.clip("fwoomp",.3,{rate:n*1.3});break;case"coffin":this.clip("creak",.34,{rate:n*1.4}),this.clip("cardboard",.6,{rate:n*.72,delay:.42});break;case"charger":this.clip("magnet",.5,{rate:n*1.5}),t&&this.clip("charger",.55,{delay:.12,vary:.02});break;case"cushion":this.clip("fwoomp",.62,{rate:n*.88}),t&&this.clip("harp",.18,{rate:1.5,delay:.12,vary:.02});break;default:this.clip("cardboard",.62,{rate:n})||this.boxLand()}t||this.clip("deny",.16,{delay:.1})}boxLand(){this.tone(120,.16,"sine",.45,70),this.noise(.1,.25,900),this.noise(.05,.12,3e3,.05)}bonk(){this.ok("bonk",.08)&&(this.clip("bonk",.75)||(this.tone(240,.12,"square",.12,120),this.tone(1800,.25,"sine",.06,1700,.05),this.tone(2400,.25,"sine",.04,2300,.1)))}splash(){this.ok("splash",.08)&&(this.clip("splash",.6)||(this.noise(.3,.3,2200),[900,1300,1100].forEach((e,t)=>this.tone(e,.06,"sine",.08,e*1.6,.04+t*.05))))}whoosh(){this.ok("whoosh",.1)&&(this.clip("whistleDown",.3,{rate:2})||(this.noise(.4,.12,1500),this.tone(500,.4,"sine",.06,200)))}place(){this.ok("place",.04)&&(this.clip("place",.5,{vary:.1})||(this.tone(300,.07,"sine",.35,180),this.noise(.04,.1,2e3)))}pick(){this.ok("pick",.04)&&(this.clip("pick",.34,{vary:.1})||this.tone(500,.06,"sine",.18,700))}rotate(){this.ok("rot",.04)&&(this.clip("click",.32,{vary:.1})||(this.tone(700,.05,"triangle",.15,900),this.tone(1e3,.04,"triangle",.1,void 0,.04)))}remove(){this.ok("rem",.04)&&(this.clip("remove",.42,{vary:.08})||this.tone(600,.15,"sine",.2,200))}tap(){this.ok("tap",.03)&&(this.clip("tap",.24)||this.tone(800,.04,"sine",.12))}deny(){this.ok("deny",.1)&&(this.clip("deny",.2,{vary:.02})||(this.tone(220,.1,"square",.06),this.tone(180,.12,"square",.06,void 0,.09)))}coin(e=0){if(!this.ok("coin",.045))return;const t=1175*Math.pow(2,Math.min(12,e)/12);this.tone(t,.07,"triangle",.14),this.tone(t*1.5,.22,"triangle",.13,void 0,.05)}buy(){!this.ctx||this.muted||(this.coin(0),this.clip("xylo",.4,{vary:0,delay:.06})||[523,784,1047].forEach((e,t)=>this.tone(e,.18,"triangle",.16,void 0,.06+t*.08)))}ding(e){!this.ctx||this.muted||(e?[1047,1319,1568]:[880,1175]).forEach((t,n)=>this.tone(t,.26,"triangle",.16,void 0,n*.055))}jingle(){if(!this.ctx||this.muted)return;if(this.clip("xylo",.5,{vary:0})){this.clip("chime",.5,{vary:0,delay:.42}),this.clip("party",.2,{vary:.06,delay:.5});return}const e=[523,659,784,1047,784,1047,1319],t=[0,.1,.2,.3,.45,.55,.65];e.forEach((n,i)=>{this.tone(n,i===e.length-1?.6:.14,"triangle",.22,void 0,t[i]),this.tone(n*2,.1,"sine",.05,void 0,t[i])})}fail(){!this.ctx||this.muted||this.clip("lose",.5,{vary:0})||[[392,370],[370,349],[349,262]].forEach(([e,t],n)=>this.tone(e,n===2?.7:.28,"sawtooth",.06,t,n*.3))}machine(){this.ok("machine",.08)&&(this.clip("click",.34,{rate:.72})||this.tone(260,.08,"triangle",.1,340))}gear(e){if(this.ok("gear",.08)){if(this.effects){if(e==="wings")for(let t=0;t<3;t++)this.clip("wing",.5-t*.1,{rate:1.25,delay:t*.13});else e==="cloak"?this.clip("cloak",.6,{rate:.85}):e==="armour"?this.clip("clank",.6):e==="antenna"?this.clip("antenna",.42,{rate:1.15}):this.clip("harp",.45,{vary:.02});return}switch(e){case"antenna":this.tone(900,.18,"sine",.16,1800),this.tone(1200,.22,"sine",.1,2600,.08);break;case"wings":for(let t=0;t<4;t++)this.noise(.06,.18,1400,t*.07);break;case"cloak":this.noise(.32,.16,1800),this.tone(300,.3,"sine",.06,160);break;case"armour":this.tone(1650,.12,"square",.05,1500),this.tone(2480,.2,"triangle",.08,2400,.02),this.noise(.05,.2,6e3),this.tone(1650,.12,"square",.04,1500,.16);break;default:[1318,1568,2093,2637].forEach((t,n)=>this.tone(t,.16,"triangle",.09,void 0,n*.06))}}}gearMax(){if(this.ok("gearmax",.1)){if(this.clip("click",.3,{rate:.8})){this.clip("click",.3,{rate:.66,delay:.1});return}this.tone(500,.06,"square",.05),this.tone(420,.08,"square",.05,void 0,.08)}}form(e){if(this.ok("form",.1)){if(this.effects){e==="robot"?this.clip("robot",.4,{rate:1.1,vary:.02}):e==="skeleton"?this.clip("bones",.55):e==="ghost"?this.clip("ghost",.5):e==="vampire"?(this.clip("cloak",.5,{rate:.7}),this.clip("ghost",.4,{rate:.7})):this.clip("blanket",.3);return}if(e==="robot")[523,659,784,1046].forEach((t,n)=>this.tone(t,.08,"square",.05,void 0,n*.07)),this.tone(220,.35,"sawtooth",.04,880,.05);else if(e==="ghost")this.tone(600,.6,"sine",.1,900),this.tone(606,.6,"sine",.08,880,.03);else if(e==="skeleton")for(let t=0;t<5;t++)this.tone(900+t*140,.04,"square",.05,void 0,t*.05);else e==="vampire"?(this.tone(330,.4,"triangle",.1,220),this.tone(392,.4,"triangle",.08,262,.12),this.noise(.3,.08,1200,.05)):this.noise(.2,.1,900)}}magnet(){this.ok("magnet",.1)&&(this.clip("magnet",.45)||(this.tone(110,.25,"sawtooth",.05,220),this.tone(1400,.08,"square",.04,900,.18)))}flutter(){if(this.ok("flutter",.05)){if(this.effects){for(let e=0;e<2;e++)this.clip("wing",.3,{rate:1.5,delay:e*.1});return}for(let e=0;e<3;e++)this.noise(.04,.12,2200,e*.06)}}purr(){this.ok("purr",.5)&&this.purring(1,.22,.9)}purring(e=1,t=.6,n=.45){if(this.muted||!this.ctx||!this.master)return;const i=this.ctx,r=i.currentTime;if(!this.purrNow){this.purrBuf??=$d(i);const c=i.createBufferSource();c.buffer=this.purrBuf,c.loop=!0;const l=i.createGain();l.gain.value=0,c.connect(l).connect(this.master);const h={src:c,g:l};c.onended=()=>{c.disconnect(),l.disconnect(),this.purrNow===h&&(this.purrNow=null)},c.start(),this.purrNow=h}const{src:o,g:a}=this.purrNow;o.playbackRate.setTargetAtTime([1.2,1,.84][e]??1,r,.05),a.gain.cancelScheduledValues(r),a.gain.setTargetAtTime(t,r,.14),a.gain.setTargetAtTime(0,r+n,.3),o.stop(r+n+2)}hush(){if(!this.purrNow||!this.ctx)return;const e=this.ctx.currentTime;this.purrNow.g.gain.cancelScheduledValues(e),this.purrNow.g.gain.setTargetAtTime(0,e,.08),this.purrNow.src.stop(e+.6)}unlockFanfare(){!this.ctx||this.muted||this.clip("bigHarp",.5,{vary:0})||([523,659,784,1046,1318].forEach((e,t)=>{this.tone(e,.28,"triangle",.12,void 0,t*.09),this.tone(e*2,.2,"sine",.04,void 0,t*.09+.02)}),[1568,2093,2637].forEach((e,t)=>this.tone(e,.5,"sine",.05,void 0,.5+t*.05)),this.noise(.6,.04,9e3,.45))}stamp(){if(!(!this.ctx||this.muted)){if(this.clip("cork",.7,{vary:0})){this.clip("party",.32,{vary:0,delay:.05}),this.tone(130,.22,"sine",.35,60);return}this.noise(.08,.45,2400),this.tone(150,.25,"sine",.45,60),[523,659,784].forEach(e=>this.tone(e,.35,"triangle",.09,void 0,.04))}}revealPop(e){if(!this.ctx||this.muted)return;const n=[0,2,4,7,9][e%5]+12*Math.floor(e/5),i=Math.pow(2,n/12);if(this.clip("toy",.34,{rate:.9*i,vary:0})){this.clip("blip",.16,{rate:Math.min(2.4,1.1*i),vary:0});return}const r=523*i;this.tone(r,.2,"triangle",.2),this.tone(r*2,.12,"sine",.06,void 0,.01),this.noise(.03,.06,7e3)}revealAll(){if(!(!this.ctx||this.muted)){if(this.clip("chime",.45,{vary:0})){this.clip("party",.28,{vary:0,delay:.08}),this.clip("cork",.4,{vary:0});return}[523,659,784,1046,1318,1568].forEach((e,t)=>this.tone(e,.4,"triangle",.1,void 0,t*.045)),this.noise(.5,.05,9e3,.25)}}swish(){this.ok("swish",.15)&&(this.clip("page",.3)||this.noise(.18,.06,2600))}tone(e,t,n,i,r,o=0){const a=this.ctx,c=a.currentTime+o,l=a.createOscillator(),h=a.createGain();l.type=n,l.frequency.setValueAtTime(e,c),r&&l.frequency.exponentialRampToValueAtTime(r,c+t),h.gain.setValueAtTime(1e-4,c),h.gain.exponentialRampToValueAtTime(i,c+.008),h.gain.exponentialRampToValueAtTime(1e-4,c+t),l.connect(h).connect(this.master),l.onended=()=>{l.disconnect(),h.disconnect()},l.start(c),l.stop(c+t+.02)}noise(e,t,n,i=0){const r=this.ctx;if(!this.noiseBuf){const h=r.sampleRate;this.noiseBuf=r.createBuffer(1,h,r.sampleRate);const u=this.noiseBuf.getChannelData(0);for(let d=0;d<h;d++)u[d]=Math.random()*2-1}const o=r.currentTime+i,a=r.createBufferSource();a.buffer=this.noiseBuf;const c=r.createBiquadFilter();c.type="lowpass",c.frequency.value=n;const l=r.createGain();l.gain.setValueAtTime(t,o),l.gain.linearRampToValueAtTime(1e-4,o+e),a.connect(c).connect(l).connect(this.master),a.onended=()=>{a.disconnect(),c.disconnect(),l.disconnect()},a.start(o,Math.random()*Math.max(0,1-e),e)}}function $d(s){const e=s.sampleRate,t=[{secs:.95,beat:27,loud:.62,bright:1.15},{secs:1.3,beat:23.5,loud:1,bright:1},{secs:1.02,beat:26.4,loud:.66,bright:1.12},{secs:1.22,beat:23,loud:.95,bright:.97}],n=.07,i=s.createBuffer(1,Math.ceil(t.reduce((l,h)=>l+h.secs+n,0)*e),e),r=i.getChannelData(0);let o=0;for(const l of t){const h=Math.floor(l.secs*e),u=new Float32Array(h);for(let d=.01;d<l.secs-.03;d+=1/l.beat*(.96+Math.random()*.08)){const f=Math.floor(d*e),m=.8+Math.random()*.35;for(let _=0;_<e*.03&&f+_<h;_++){const g=_/e;u[f+_]+=m*(Math.exp(-g/.0012)*.9+(Math.random()*2-1)*Math.min(1,g/.002)*Math.exp(-g/.008)*.5)}}for(const[d,f,m]of[[130,70,.5],[290,110,1],[560,180,.95],[1050,340,.36],[2300,900,.08]]){const _=Math.exp(-Math.PI*f/e),g=2*Math.PI*d*l.bright/e,p=2*_*Math.cos(g),v=(1-_)*Math.sin(g)*m;let b=0,y=0;for(let T=0;T<h;T++){const E=(u[T]-(T?u[T-1]*.97:0))*v+p*b-_*_*y;y=b,b=E;const x=T/h;r[o+T]+=E*l.loud*Math.min(1,x/.18)*Math.min(1,(1-x)/.22)}}o+=h+Math.floor(n*e)}let a=0;for(const l of r)a+=l*l;const c=.17/Math.sqrt(a/r.length);for(let l=0;l<r.length;l++)r[l]=.9*Math.tanh(r[l]*c/.9);return i}const Et=(s,e,t,n,i,r,o)=>({id:s,name:e,file:t,part:n,size:i,price:r,tint:o}),pu=.02,po=24,tr=[Et("tulips","Tulips","garden-kit","prop_tulips",.6,40),Et("mushrooms","Mushrooms","garden-kit","prop_mushrooms",.6,60),Et("plant","Pot plant","workshop-kit","prop_plant",.6,90),Et("flowerbed","Flowerbed","garden-kit","prop_flowerbed",1,150),Et("cushion","Cushion","bedtime-room","room_cushion",.75,250),Et("plush","Plush toy","bedtime-room","room_plush",.7,400),Et("parcels","Parcels","workshop-kit","prop_parcels",.9,600),Et("lamppost","Lamp post","winter-decor","lights_lamppost",.4,900),Et("tree","Tree","garden-kit","prop_tree",1.5,1400),Et("banner","Banner","medieval-kit","prop_banner",.7,2200),Et("barrels","Barrels","medieval-castle","scn_barrels",.85,3500),Et("candelabra","Candelabra","gothic-kit","prop_candelabra",.65,5e3),Et("snowman","Snowman","winter-kit","prop_snowman",.85,8e3),Et("rocket","Rocket","space-kit","prop_rocket",.95,2e4),Et("cart","Flower cart","medieval-castle","scn_cart",1.05,0),Et("arch","Light arch","winter-decor","lights_arch",1.25,0),Et("cauldron","Witch cauldron","gothic-hall","hall_cauldron",.9,0),Et("ghost","Friendly ghost","gothic-hall","hall_ghost",.8,0),Et("ufo","Crashed UFO","space-kit","dest_ufo",1,0,"#ffd36b")],cr=s=>tr.find(e=>e.id===s),ze=(s,e,t)=>({name:s,price:e,value:t}),Tl=s=>`${Math.round(s*100)}%`,Kd=s=>s<3600?`${Math.round(s/60)} min`:`${+(s/3600).toFixed(1)} h`,Vi=[{id:"treats",group:"gear",title:"Treats",effect:s=>s===1?"Rare cats: normal chance":`Rare or better cats: ×${s}`,steps:[ze("Basic treats",0,1),ze("Tasty tuna",90,1.25),ze("Salmon bites",1400,1.5),ze("Creamy treats",16e3,1.8),ze("Moonlight milk",22e4,2.2),ze("Cosmic kibble",3e6,2.7)]},{id:"toy",group:"gear",title:"Toys",effect:s=>s===1?"Cats arrive: normal speed":`Cats arrive ${Tl(s-1)} faster`,steps:[ze("Bit of string",0,1),ze("Feather wand",160,1.25),ze("Squeaky mouse",2400,1.5),ze("Laser dot",34e3,1.8),ze("Magic wand",5e5,2.2)]},{id:"catnip",group:"gear",title:"Catnip",effect:s=>`Mutation chance: ${Tl(s)}`,steps:[ze("No catnip",0,.1),ze("Catnip pinch",420,.13),ze("Catnip pouch",6e3,.17),ze("Wild catnip",9e4,.22),ze("Starlight catnip",12e5,.28)]},{id:"bowl",group:"gear",title:"Food bowl",effect:s=>s===1?"Large and giant cats: normal chance":`Large and giant cats: ×${s}`,steps:[ze("Small bowl",0,1),ze("Deep bowl",750,1.4),ze("Big bowl",11e3,1.9),ze("Bottomless bowl",15e4,2.5)]},{id:"room",group:"home",title:"Room for cats",effect:s=>`${s} cats can live here`,steps:[ze("Cardboard box",0,3),ze("Picnic basket",60,5),ze("Snug bed",900,7),ze("Round tent",9e3,9),ze("Royal cushion",8e4,11),ze("Toy chest",6e5,13),ze("Cat castle",4e6,15)]},{id:"visitors",group:"home",title:"Visitors",effect:s=>s===1?"Cats earn the normal amount":`Every cat earns ×${s}`,steps:[ze("Quiet lawn",0,1),ze("Curious mouse",260,1.2),ze("Woolly guest",4e3,1.45),ze("Visiting bats",55e3,1.75),ze("Baby dragon",7e5,2.1),ze("Tour rocket",6e6,2.5)]},{id:"well",group:"home",title:"Wishing well",effect:s=>`Holds ${Kd(s)} of coins`,steps:[ze("Old well",0,600),ze("Swept well",330,1800),ze("Deep well",5e3,3600),ze("Lucky well",7e4,7200),ze("Endless well",9e5,14400)]},{id:"spots",group:"home",title:"Hiding places",effect:s=>s===0?"3 hiding places on each island":`${3+s} hiding places on each island`,steps:[ze("A few places",0,0),ze("One more each",600,1),ze("Two more each",2e4,2)]}],Cc=s=>Vi.find(e=>e.id===s),Ss=[{id:"common",name:"Common",color:"#8fb3a4",dark:"#4f7566",income:1,firstFind:15,buildUp:0,hold:2.6,guarded:!1},{id:"uncommon",name:"Uncommon",color:"#58c96b",dark:"#2f8a44",income:3,firstFind:30,buildUp:1,hold:2.8,guarded:!1},{id:"rare",name:"Rare",color:"#4aa8ff",dark:"#1f6fc4",income:8,firstFind:80,buildUp:2,hold:0,guarded:!1},{id:"epic",name:"Epic",color:"#b36bff",dark:"#7434c4",income:24,firstFind:300,buildUp:3,hold:0,guarded:!0},{id:"legendary",name:"Legendary",color:"#ffb21f",dark:"#b87400",income:80,firstFind:1500,buildUp:4,hold:0,guarded:!0},{id:"mythical",name:"Mythical",color:"#ff5d8f",dark:"#c02259",income:280,firstFind:8e3,buildUp:5,hold:0,guarded:!0},{id:"secret",name:"Secret",color:"#3b2b63",dark:"#1d1238",income:1e3,firstFind:4e4,buildUp:6,hold:0,guarded:!0}],On=s=>Ss.find(e=>e.id===s),Rn=s=>Ss.findIndex(e=>e.id===s),Yd="rare",Zd=.6,qi=[{id:"moggy",code:"mo",name:"Moggy",kind:"House cat",env:"meadow",rarity:"common",colors:["orange","white","black","grey"],look:{},note:"Already thinks it lives with you."},{id:"dandelion",code:"da",name:"Dandelion",kind:"Fluffy cat",env:"meadow",rarity:"common",colors:["white","orange","grey"],look:{fluffy:!0},note:"Do not blow on it."},{id:"tulip",code:"tu",name:"Tuliptoes",kind:"Flower cat",env:"meadow",rarity:"uncommon",colors:["pink","white","green"],look:{head:"tulips"},note:"Needs watering twice a week."},{id:"shroom",code:"sh",name:"Shroomcap",kind:"Mushroom cat",env:"meadow",rarity:"uncommon",colors:["grey","red","white"],look:{head:"mushrooms"},note:"A real fun guy."},{id:"boxy",code:"bx",name:"Boxworth",kind:"Box cat",env:"meadow",rarity:"rare",colors:["orange","black","white"],look:{vehicle:"box"},note:"If it fits, it lives there now."},{id:"flutter",code:"fl",name:"Flutterpuff",kind:"Butterfly cat",env:"meadow",rarity:"rare",colors:["purple","blue","pink"],look:{fluffy:!0,butterflies:!0},note:"Never travels without its friends."},{id:"nimbus",code:"ni",name:"Nimbus",kind:"Cloud cat",env:"meadow",rarity:"epic",colors:["white","blue","pink"],look:{fluffy:!0,vehicle:"cloud"},note:"Partly cloudy, with a chance of naps."},{id:"unicat",code:"un",name:"Unipurrn",kind:"Unicorn cat",env:"meadow",rarity:"legendary",colors:["white","pink","purple"],look:{fluffy:!0,head:"horn"},note:"Insists it is a horse."},{id:"balloon",code:"ba",name:"Sir Floatsalot",kind:"Balloon cat",env:"meadow",rarity:"mythical",colors:["orange","grey","blue"],look:{vehicle:"balloons",gear:["crown"]},note:"Landing is a problem for later."},{id:"long",code:"lo",name:"Looong Cat",kind:"Long cat",env:"meadow",rarity:"secret",colors:["white","orange","black"],look:{stretch:2.5},note:"Nobody has ever seen all of it."},{id:"bones",code:"bo",name:"Rattles",kind:"Skeleton cat",env:"manor",rarity:"common",colors:["white","red","purple"],look:{form:"skeleton"},note:"Buries itself in the garden."},{id:"boo",code:"gh",name:"Boo",kind:"Ghost cat",env:"manor",rarity:"common",colors:["white","pink","blue"],look:{form:"ghost"},note:"Walks through walls. Still waits at doors."},{id:"pumpkin",code:"pu",name:"Pumpkin Spice",kind:"Pumpkin cat",env:"manor",rarity:"uncommon",colors:["orange","black","green"],look:{head:"pumpkin"},note:"In season all year."},{id:"count",code:"co",name:"Count Purrcula",kind:"Vampire cat",env:"manor",rarity:"uncommon",colors:["black","grey","red"],look:{form:"vampire"},note:"I vant to nap in your lap."},{id:"bat",code:"bt",name:"Flitterfang",kind:"Bat cat",env:"manor",rarity:"rare",colors:["purple","black","red"],look:{gear:["wings"]},note:"Sleeps upside down. Falls off a lot."},{id:"candle",code:"ca",name:"Wickers",kind:"Candle cat",env:"manor",rarity:"rare",colors:["white","grey","purple"],look:{fluffy:!0,head:"candles"},note:"Keep away from curtains."},{id:"brew",code:"br",name:"Bubbles",kind:"Cauldron cat",env:"manor",rarity:"epic",colors:["green","black","orange"],look:{vehicle:"cauldron"},note:"Bath time went very wrong."},{id:"baron",code:"bn",name:"Baron von Floof",kind:"Vampire lord",env:"manor",rarity:"legendary",colors:["white","black","purple"],look:{form:"vampire",fluffy:!0,gear:["wings","cloak"]},note:"Four hundred years old. Still knocks cups over."},{id:"queen",code:"qu",name:"Queen Marrow",kind:"Skeleton queen",env:"manor",rarity:"mythical",colors:["pink","blue","white"],look:{form:"skeleton",gear:["cloak","crown"]},note:"Rules from beyond the litter tray."},{id:"napper",code:"na",name:"The Eternal Napper",kind:"Coffin cat",env:"manor",rarity:"secret",colors:["black","purple","white"],look:{vehicle:"coffin",form:"vampire"},note:"Do not disturb until next century."}],Bt=s=>qi.find(e=>e.id===s),mu=s=>qi.filter(e=>e.env===s),oi={lure:1.5,rest:10,lap:1.5,laps:2,good:.24,perfect:.085},gu={perfect:1.5,good:1.2,miss:1},Jd=5,Qd=25,jd=[{species:"moggy",color:"orange",size:"normal",mutation:null,accessory:null},{species:"dandelion",color:"white",size:"small",mutation:null,accessory:null},{atLeast:"uncommon",mutation:null},{species:"moggy",color:"grey",mutation:"shiny",accessory:null},null,{atLeast:"rare"},null,{mutation:"golden"}],ef=12,tf=12,Mr=[{id:"white",code:"w",name:"White",swatch:"#ffffff"},{id:"orange",code:"o",name:"Ginger",swatch:"#f8a54f"},{id:"black",code:"k",name:"Black",swatch:"#3e3747"},{id:"grey",code:"g",name:"Grey",swatch:"#8b8f9d"},{id:"green",code:"n",name:"Green",swatch:"#9fdc8a"},{id:"purple",code:"p",name:"Purple",swatch:"#b892f2"},{id:"pink",code:"i",name:"Pink",swatch:"#ffaccb"},{id:"blue",code:"b",name:"Blue",swatch:"#8fc4f5"},{id:"red",code:"r",name:"Red",swatch:"#e8706a"}],Gn=[{id:"tiny",code:"t",name:"Tiny",weight:9,income:1.5,body:"small",scale:.72},{id:"small",code:"s",name:"Small",weight:23,income:1,body:"small",scale:1},{id:"normal",code:"n",name:"Normal",weight:48,income:1,body:"medium",scale:1},{id:"large",code:"l",name:"Large",weight:16,income:1.75,body:"large",scale:1,big:!0},{id:"giant",code:"g",name:"Giant",weight:4,income:3,body:"large",scale:1.45,big:!0}],nf=.6,Ls=[{id:"shiny",code:"s",name:"Shiny",weight:26,income:2,color:"#5cc8e8"},{id:"golden",code:"g",name:"Golden",weight:18,income:3,color:"#f0a800"},{id:"glowing",code:"l",name:"Glowing",weight:14,income:3,color:"#6fcf3a"},{id:"frozen",code:"f",name:"Frozen",weight:12,income:4,color:"#4db4ff"},{id:"shadow",code:"d",name:"Shadow",weight:9,income:5,color:"#6b4bb0"},{id:"mechanical",code:"m",name:"Mechanical",weight:8,income:5,color:"#6f86a8"},{id:"ghostly",code:"h",name:"Ghostly",weight:6,income:6,color:"#8f7cf0"},{id:"crystal",code:"c",name:"Crystal",weight:4,income:8,color:"#e46be0"},{id:"rainbow",code:"r",name:"Rainbow",weight:2,income:12,color:"#ff6f91"},{id:"cosmic",code:"o",name:"Cosmic",weight:1,income:20,color:"#5a3fd0"}],sf=.12,Lc=[{id:"bow",code:"b",name:"Bow tie",weight:40,income:1.2},{id:"antenna",code:"a",name:"Antennas",weight:25,income:1.3},{id:"santaHat",code:"s",name:"Santa hat",weight:18,income:1.4},{id:"helmet",code:"h",name:"Knight helmet",weight:12,income:1.5},{id:"crown",code:"c",name:"Crown",weight:5,income:2}],Ro=(s,e)=>s.find(t=>t.id===e),Pc=s=>Ro(Mr,s),Bn=s=>Ro(Gn,s),ui=s=>Ro(Ls,s),lr=s=>Ro(Lc,s);function wn(s){const e=On(Bt(s.species).rarity).income;return rf(e*Bn(s.size).income*(s.mutation?ui(s.mutation).income:1)*(s.accessory?lr(s.accessory).income:1))}const rf=s=>Math.round(s*10)/10,zi=(s,e)=>Cc(e).steps[s.levels[e]].value,Hi=s=>zi(s,"room"),_u=s=>zi(s,"visitors")*(1+pu*Math.min(po,s.placed.length));function Ic(s){const e=new Set(s.active);return s.cats.reduce((t,n)=>t+(e.has(n.id)?wn(n):0),0)*_u(s)}const Ca=s=>Ic(s)*zi(s,"well"),of=(s,e)=>Math.ceil(wn(s)*Jd+(e?On(Bt(s.species).rarity).firstFind:0)),La=s=>Math.ceil(wn(s)*Qd),af=s=>On(Bt(s.species).rarity).guarded||!!s.mutation&&ui(s.mutation).income>=4||s.size==="giant",El=["","K","M","B","T"];function gt(s){if(s<1e3)return s<10&&s%1?s.toFixed(1):String(Math.floor(s));let e=0;for(;s>=1e3&&e<El.length-1;)s/=1e3,e++;return`${s<10?Math.floor(s*10)/10:Math.floor(s)}${El[e]}`}const xt=(s,e,t,n,i,r=0,o)=>({file:s,part:e,x:t,z:n,size:i,turn:r,solid:o}),xu={sky:"#a9def5",fog:"#c9ecf7",hemi:"#fff8ee",ground:"#b9c98a",hemiPower:1.9,sun:"#fff0d2",sunPower:2.3},Zt={id:"home",name:"Your sanctuary",x:0,z:0,r:4.7,top:"#bfe695",side:"#c98a5a",light:xu,scenery:[xt("garden-kit","prop_tree",-4,1.6,1.6,.4,.4),xt("garden-kit","prop_tulips",4.2,-.2,.5),xt("garden-kit","prop_flowerbed",-3,3.2,.95,.6,.35),xt("garden-kit","prop_mushrooms",4,1.9,.45,.2)]},Ue={start:{x:-.2,z:1.5},well:{x:-1.75,z:-1.7,r:.5},bench:{x:3,z:-1.7,r:.6,turn:-.75},bowl:{x:1.9,z:1.9,r:.42},houses:[{file:"workshop-kit",part:"dest_box",size:.95,x:-2.5,z:.5,turn:.5,r:.42,seat:.05,tint:"#ff8fae"},{file:"garden-kit",part:"dest_basket",size:.95,x:-1.4,z:3.3,turn:.2,r:.42,seat:.08,tint:"#8ec5ff"},{file:"bedtime-kit",part:"dest_bed",size:1.05,x:.35,z:3.9,turn:0,r:.45,seat:.12,tint:"#9be29b"},{file:"medieval-kit",part:"prop_tent",size:1.35,x:-3.9,z:-.7,turn:.9,r:.62,seat:-1,tint:""},{file:"medieval-kit",part:"dest_cushion",size:1,x:2.2,z:3.4,turn:-.4,r:.42,seat:.12,tint:"#ffd36b"},{file:"bedtime-kit",part:"prop_toybox",size:1,x:3.7,z:.8,turn:-.9,r:.45,seat:-1,tint:""},{file:"medieval-castle",part:"castle_mini",size:1.75,x:-.7,z:-3.6,turn:.2,r:.75,seat:-1,tint:""}]},Xn=[{id:"meadow",name:"The Meadow",x:3.4,z:-10.6,r:5,top:"#a5db7c",side:"#b07a4e",light:xu,price:0,odds:{common:57,uncommon:29,rare:10,epic:3,legendary:.8,mythical:.17,secret:.03},spots:[{id:"m1",kind:"bush",x:-1.9,z:1.5},{id:"m2",kind:"stump",x:1.9,z:.9,turn:.4},{id:"m3",kind:"bush",x:.1,z:-1.7,turn:1.2},{id:"m4",kind:"box",x:3.1,z:-1.7,turn:-.4,needs:1},{id:"m5",kind:"basket",x:-2.9,z:-1.2,turn:.5,needs:2}],scenery:[xt("garden-kit","prop_tree",-3.7,-2.7,1.9,0,.42),xt("garden-kit","prop_tree",3.3,-3.4,2.1,1.3,.45),xt("garden-kit","prop_tree",-1.3,-4.1,1.7,2.2,.4),xt("garden-kit","prop_flowerbed",1.5,-3.9,1.1,.1,.4),xt("garden-kit","prop_flowerbed",4.1,.6,1,-1.2,.38),xt("garden-kit","prop_mushrooms",-4.1,.3,.65,.4),xt("garden-kit","prop_mushrooms",1.2,2.9,.45,1.4),xt("garden-kit","prop_tulips",-3.2,2.6,.55,.6),xt("garden-kit","prop_tulips",3.4,2.4,.55,.2),xt("garden-kit","prop_tulips",.2,.2,.42,1.2)]},{id:"manor",name:"The Haunted Manor",x:-8.3,z:-7.6,r:5,top:"#8d7fb8",side:"#5a4274",price:18e3,light:{sky:"#4a3a7c",fog:"#6a559c",hemi:"#cdbcff",ground:"#5a4080",hemiPower:1.75,sun:"#ffd2b8",sunPower:1.5},odds:{common:45,uncommon:31,rare:16,epic:5.6,legendary:1.8,mythical:.5,secret:.1},spots:[{id:"h1",kind:"pumpkin",x:1.9,z:1.6},{id:"h2",kind:"coffin",x:-1.8,z:1.5,turn:.5},{id:"h3",kind:"cauldron",x:.2,z:-.7},{id:"h4",kind:"organ",x:3.2,z:-1.2,turn:-.7,needs:1},{id:"h5",kind:"coffin",x:-3.3,z:-.8,turn:1,needs:2}],scenery:[xt("gothic-hall","hall_back",0,-3.55,6.2,0,void 0),xt("gothic-hall","hall_carpet",0,2.6,1.7,0),xt("gothic-kit","prop_candelabra",-1.7,-2.3,.62,0,.3),xt("gothic-kit","prop_candelabra",1.7,-2.3,.62,0,.3),xt("gothic-hall","hall_pumpkins",3.7,1.7,.95,-.5,.42),xt("gothic-hall","hall_ghost",-3.9,1.4,.75,.6,.3),xt("gothic-hall","hall_books",-2.4,3.3,.7,.5,.3),xt("gothic-kit","prop_pumpkin",-3.2,2.7,.6,-.2,.3)]}],en=s=>Xn.find(e=>e.id===s),Pa=[Zt,...Xn],Ia=s=>Pa.find(e=>e.id===s),Al={id:"start",kind:"box",x:.75,z:-.35,turn:.1},cf=[{from:"home",to:"meadow"},{from:"home",to:"manor"}],ms=[{id:"meadow3",scope:"meadow",need:3,coins:50},{id:"meadow5",scope:"meadow",need:5,coins:250,decor:"cart"},{id:"meadow7",scope:"meadow",need:7,coins:2500},{id:"meadow10",scope:"meadow",need:10,coins:25e4,decor:"arch"},{id:"manor3",scope:"manor",need:3,coins:2e3},{id:"manor5",scope:"manor",need:5,coins:8e3,decor:"ghost"},{id:"manor7",scope:"manor",need:7,coins:6e4,decor:"cauldron"},{id:"manor10",scope:"manor",need:10,coins:1e6},{id:"all15",scope:"all",need:15,coins:25e4,decor:"ufo"},{id:"all20",scope:"all",need:20,coins:5e6}];function gs(s,e,t){const n=s.reduce((r,o)=>r+e(o),0);let i=t()*n;for(const r of s)if(i-=e(r),i<0)return r;return s[s.length-1]}function lf(s,e){const t=Rn(Yd),n=Ss.filter(c=>qi.some(l=>l.env===s.id&&l.rarity===c.id)),i=n.reduce((c,l)=>c+s.odds[l.id],0),r=n.filter(c=>Rn(c.id)>=t).reduce((c,l)=>c+s.odds[l.id],0)/i,o=Math.min(Math.max(r,Zd),r*e),a={};for(const c of Ss){const l=n.includes(c)?s.odds[c.id]/i:0;a[c.id]=l*(Rn(c.id)>=t?r?o/r:0:(1-o)/(1-r))}return a}function hf(s){const e=Gn.reduce((i,r)=>i+r.weight,0),t=Gn.filter(i=>i.big).reduce((i,r)=>i+r.weight,0)/e,n=Math.min(.8,t*s);return Gn.map(i=>i.weight/e*(i.big?n/t:(1-n)/(1-t)))}function uf(s,e,t,n){const i=lf(s,e),r=n?Rn(n):0,o=Ss.filter(c=>Rn(c.id)>=r&&i[c.id]>0),a=gs(o,c=>i[c.id],t);return gs(mu(s.id).filter(c=>c.rarity===a.id),()=>1,t)}const df=s=>!s.look.head&&!s.look.gear?.length&&s.look.form!=="vampire"&&!s.look.stretch;function ff(s,e,t,n,i){const r=n?.species?Bt(n.species):uf(s,e.luck,t,n?.atLeast??i),o=hf(e.big),a=n?.size??gs(Gn,f=>o[Gn.indexOf(f)],t).id,c=t()<Math.min(nf,e.mutation),l=n?.mutation!==void 0?n.mutation:c?gs(Ls,f=>f.weight,t).id:null,h=n?.color??gs(r.colors,()=>1,t),u=df(r)&&t()<sf,d=n?.accessory!==void 0?n.accessory:u?gs(Lc,f=>f.weight,t).id:null;return{species:r.id,color:h,size:a,mutation:l,accessory:d}}const pf=1;function Na(s){return{coins:0,well:0,countedAt:s,cats:[],nextId:1,active:[],levels:Object.fromEntries(Vi.map(e=>[e.id,0])),envs:Xn.filter(e=>e.price===0).map(e=>e.id),dex:{},unseen:[],claimed:[],decor:{},placed:[],finds:0,dry:0,tips:[],muted:!1}}const vu=(s,e)=>s.toString(36).padStart(e,"0"),mf=s=>vu(s.id,3)+Bt(s.species).code+Pc(s.color).code+Bn(s.size).code+(s.mutation?ui(s.mutation).code:"-")+(s.accessory?lr(s.accessory).code:"-");function gf(s){const e=parseInt(s.slice(0,3),36),t=qi.find(r=>r.code===s.slice(3,5)),n=Mr.find(r=>r.code===s[5]),i=Gn.find(r=>r.code===s[6]);return!t||!n||!i||!(e>0)?null:{id:e,species:t.id,color:n.id,size:i.id,mutation:Ls.find(r=>r.code===s[7])?.id??null,accessory:Lc.find(r=>r.code===s[8])?.id??null}}const Go=9;function _f(s){const e=(t,n)=>n.map(i=>t.find(r=>r.id===i).code).join("");return JSON.stringify({v:pf,c:Math.floor(s.coins),w:Math.round(s.well),t:s.countedAt,n:s.nextId,k:s.cats.map(mf).join(""),a:s.active.map(t=>vu(t,3)).join(""),l:s.levels,e:s.envs,d:Object.entries(s.dex).map(([t,n])=>[Bt(t).code,n.found,e(Mr,n.colors),e(Gn,n.sizes),e(Ls,n.mutations)]),u:s.unseen,r:s.claimed,o:s.decor,p:s.placed.map(t=>[t.decor,+t.x.toFixed(2),+t.z.toFixed(2),+t.turn.toFixed(2)]),f:s.finds,y:s.dry,i:s.tips,m:s.muted?1:0})}const _n=(s,e=0)=>typeof s=="number"&&Number.isFinite(s)&&s>=0?s:e,Ji=s=>Array.isArray(s)?s:[];function xf(s,e){let t;try{t=JSON.parse(s)}catch{return null}if(!t||typeof t!="object"||_n(t.v)<1)return null;const n=Na(e);n.coins=_n(t.c),n.well=_n(t.w),n.countedAt=Math.min(e,_n(t.t,e));const i=typeof t.k=="string"?t.k:"",r=new Set;for(let h=0;h+Go<=i.length;h+=Go){const u=gf(i.slice(h,h+Go));u&&!r.has(u.id)&&(r.add(u.id),n.cats.push(u))}n.nextId=Math.max(_n(t.n,1),1,...n.cats.map(h=>h.id+1));const o=t.l??{};for(const h of Vi)n.levels[h.id]=Math.min(h.steps.length-1,Math.floor(_n(o[h.id])));for(const h of Xn)Ji(t.e).includes(h.id)&&!n.envs.includes(h.id)&&n.envs.push(h.id);const a=typeof t.a=="string"?t.a:"";for(let h=0;h+3<=a.length;h+=3){const u=parseInt(a.slice(h,h+3),36);r.has(u)&&!n.active.includes(u)&&n.active.length<Hi(n)&&n.active.push(u)}for(const h of Ji(t.d)){const[u,d,f,m,_]=Ji(h),g=qi.find(v=>v.code===u);if(!g)continue;const p=(v,b)=>typeof b=="string"?[...new Set([...b].flatMap(y=>v.filter(T=>T.code===y).map(T=>T.id)))]:[];n.dex[g.id]={found:_n(d),colors:p(Mr,f),sizes:p(Gn,m),mutations:p(Ls,_)}}const c=h=>Ji(h).filter(u=>typeof u=="string");n.unseen=c(t.u).filter(h=>n.dex[h]),n.claimed=c(t.r),n.tips=c(t.i);const l=t.o??{};for(const h of tr)_n(l[h.id])>0&&(n.decor[h.id]=Math.floor(_n(l[h.id])));for(const h of Ji(t.p)){const[u,d,f,m]=Ji(h),_=n.placed.filter(g=>g.decor===u).length;typeof u=="string"&&(n.decor[u]??0)>_&&[d,f,m].every(g=>typeof g=="number"&&Number.isFinite(g))&&n.placed.push({decor:u,x:d,z:f,turn:m})}return n.finds=_n(t.f),n.dry=_n(t.y),n.muted=t.m===1,n}class vf{constructor(e,t,n){this.store=e,this.now=t,this.rng=n,this.modifiers=[],this.listeners=[],this.dirty=!1;const i=e.read(),r=i?xf(i,t()):null;i&&!r&&e.setAside(i),this.state=r??Na(t()),this.tick()}on(e){this.listeners.push(e)}emit(e){this.dirty=!0;for(const t of this.listeners)t(e)}income(){return Ic(this.state)*this.boost("income")}tick(){const e=this.state,t=this.now(),n=Math.max(0,(t-e.countedAt)/1e3);e.countedAt=t;const i=Ca(e);e.well<i&&(e.well=Math.min(i,e.well+this.income()*n))}wellFull(){const e=Ca(this.state);return e>0&&this.state.well>=e}collect(){this.tick();const e=Math.floor(this.state.well);return e<1?0:(this.state.well-=e,this.earn(e),e)}earn(e){this.state.coins+=e,this.emit({type:"coins"})}pay(e){return this.state.coins<e?!1:(this.state.coins-=e,this.emit({type:"coins"}),!0)}boost(e,t){return this.modifiers.reduce((n,i)=>i[e]!==void 0&&(!i.env||i.env===t)?n*i[e]:n,1)}boosts(e,t){const n=this.state;return{luck:zi(n,"treats")*gu[t]*this.boost("luck",e),mutation:zi(n,"catnip")*this.boost("mutation",e),big:zi(n,"bowl")*this.boost("big",e)}}speed(){return zi(this.state,"toy")}find(e,t){const n=this.state;this.tick();const i=jd[n.finds]??null,r=ff(en(e),this.boosts(e,t),this.rng,i,n.dry>=ef?"rare":void 0),o={id:n.nextId++,...r},a=Bt(o.species),c=!n.dex[o.species],l=!!o.mutation&&!n.dex[o.species]?.mutations.includes(o.mutation);this.record(o),n.cats.push(o),n.finds++,n.dry=Rn(a.rarity)>=Rn("rare")?0:n.dry+1;const h=n.active.length<Hi(n);h&&n.active.push(o.id),n.finds===1&&(n.well+=tf);const u=of(o,c),d={cat:o,isNew:c,newMutation:l,coins:u,income:wn(o),settled:h};return n.coins+=u,this.emit({type:"found",find:d}),h&&this.emit({type:"residents"}),this.emit({type:"coins"}),this.save(),d}record(e){const t=this.state.dex,n=t[e.species]??={found:0,colors:[],sizes:[],mutations:[]};n.found||this.state.unseen.push(e.species),n.found++,n.colors.includes(e.color)||n.colors.push(e.color),n.sizes.includes(e.size)||n.sizes.push(e.size),e.mutation&&!n.mutations.includes(e.mutation)&&n.mutations.push(e.mutation)}cat(e){return this.state.cats.find(t=>t.id===e)}isActive(e){return this.state.active.includes(e)}sorted(){return[...this.state.cats].sort((e,t)=>wn(t)-wn(e)||t.id-e.id)}moveIn(e){const t=this.state;return!this.cat(e)||this.isActive(e)||t.active.length>=Hi(t)?!1:(this.tick(),t.active.push(e),this.emit({type:"residents"}),!0)}moveOut(e){this.tick(),this.state.active=this.state.active.filter(t=>t!==e),this.emit({type:"residents"})}moveInBest(){this.tick(),this.state.active=this.sorted().slice(0,Hi(this.state)).map(e=>e.id),this.emit({type:"residents"})}bestIsIn(){const e=n=>n.reduce((i,r)=>i+wn(this.cat(r)),0),t=this.sorted().slice(0,Hi(this.state)).map(n=>n.id);return e(t)<=e(this.state.active)+1e-6}rehome(e){const t=this.cat(e);if(!t||this.state.cats.length<=1)return 0;this.tick();const n=this.isActive(e);this.state.cats=this.state.cats.filter(r=>r.id!==e),this.state.active=this.state.active.filter(r=>r!==e);const i=La(t);return n&&this.emit({type:"residents"}),this.earn(i),this.save(),i}next(e){return Cc(e).steps[this.state.levels[e]+1]??null}upgrade(e){const t=this.next(e);return!t||(this.tick(),!this.pay(t.price))?!1:(this.state.levels[e]++,this.emit({type:"upgraded",id:e,level:this.state.levels[e]}),this.save(),!0)}isOpen(e){return this.state.envs.includes(e)}unlock(e){return this.isOpen(e)||!this.pay(en(e).price)?!1:(this.state.envs.push(e),this.emit({type:"unlocked",env:e}),this.save(),!0)}spare(e){return(this.state.decor[e]??0)-this.state.placed.filter(t=>t.decor===e).length}buyDecor(e){const t=cr(e);return!t||!t.price||!this.pay(t.price)?!1:(this.state.decor[e]=(this.state.decor[e]??0)+1,this.emit({type:"decor"}),this.save(),!0)}placeDecor(e){return this.spare(e.decor)<1||this.state.placed.length>=po?!1:(this.tick(),this.state.placed.push(e),this.emit({type:"decor"}),this.save(),!0)}storeDecor(e){this.tick(),this.state.placed=this.state.placed.filter(t=>t!==e),this.emit({type:"decor"}),this.save()}foundIn(e){return qi.filter(t=>(e==="all"||t.env===e)&&this.state.dex[t.id]).length}canClaim(e){return!this.state.claimed.includes(e.id)&&this.foundIn(e.scope)>=e.need}claimable(){return ms.filter(e=>this.canClaim(e))}claim(e){const t=ms.find(n=>n.id===e);return!t||!this.canClaim(t)?null:(this.state.claimed.push(e),t.decor&&(this.state.decor[t.decor]=(this.state.decor[t.decor]??0)+1,this.emit({type:"decor"})),t.coins&&this.earn(t.coins),this.emit({type:"dex"}),this.save(),t)}seeSpecies(e){this.state.unseen.includes(e)&&(this.state.unseen=this.state.unseen.filter(t=>t!==e),this.emit({type:"dex"}))}nextEnv(){return Xn.find(e=>!this.isOpen(e.id))??null}tip(e){return this.state.tips.includes(e)?!1:(this.state.tips.push(e),this.dirty=!0,!0)}knows(e){return this.state.tips.includes(e)}setMuted(e){this.state.muted=e,this.dirty=!0}save(){this.tick(),this.store.write(_f(this.state)),this.dirty=!1}saveIfNeeded(){this.dirty&&this.save()}reset(){const e=this.state.muted;this.state={...Na(this.now()),muted:e},this.save()}}const Vo="cat-distribution-system.v1";function yf(){let s=null;return{read(){try{return localStorage.getItem(Vo)}catch{return s}},write(e){s=e;try{localStorage.setItem(Vo,e)}catch{}},setAside(e){try{localStorage.setItem(`${Vo}.unreadable`,e)}catch{}}}}function B(s,e="",...t){const n=document.createElement(s);e&&(n.className=e);for(const i of t)i&&n.append(i);return n}function lt(s,e,...t){const n=B("button",s,...t);return n.type="button",n.addEventListener("click",i=>{i.stopPropagation(),e()}),n}const Mf={coin:'<circle cx="12" cy="12" r="10.5" fill="#f5a800"/><circle cx="12" cy="11.2" r="9.6" fill="#ffcf3f"/><circle cx="12" cy="11.2" r="7" fill="#ffb81c"/><path d="M12 15.2c-2.2 0-3.6-1-3.6-2.2 0-1.3 1.7-2.9 3.6-2.9s3.6 1.6 3.6 2.9c0 1.2-1.4 2.2-3.6 2.2z" fill="#fff3c4"/><g fill="#fff3c4"><circle cx="8.3" cy="9.6" r="1.25"/><circle cx="10.8" cy="7.8" r="1.35"/><circle cx="13.5" cy="7.8" r="1.35"/><circle cx="15.8" cy="9.6" r="1.25"/></g>',paw:'<g fill="currentColor"><path d="M12 21c-3.6 0-6-1.4-6-3.6C6 14.8 9 12 12 12s6 2.8 6 5.4C18 19.6 15.6 21 12 21z"/><ellipse cx="4.7" cy="11" rx="2.1" ry="2.8"/><ellipse cx="9" cy="6.3" rx="2.2" ry="3"/><ellipse cx="15" cy="6.3" rx="2.2" ry="3"/><ellipse cx="19.3" cy="11" rx="2.1" ry="2.8"/></g>',close:'<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',gear:'<path d="M12 2.5l1.3 2.8 2.9-.9 1.1 2.8 3 .5-.3 3L22 12l-2 1.3.3 3-3 .5-1.1 2.8-2.9-.9L12 21.5l-1.3-2.8-2.9.9-1.1-2.8-3-.5.3-3L2 12l2-1.3-.3-3 3-.5 1.1-2.8 2.9.9z" fill="currentColor"/><circle cx="12" cy="12" r="3.4" fill="var(--paper)"/>',lock:'<path d="M7.5 11V8a4.5 4.5 0 019 0v3" fill="none" stroke="currentColor" stroke-width="2.8"/><rect x="4.5" y="10.5" width="15" height="10.5" rx="3" fill="currentColor"/>',turn:'<path d="M19 12a7 7 0 11-2.3-5.2" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/><path d="M20.5 3v6h-6z" fill="currentColor"/>',check:'<path d="M5 12.5l5 5L19.5 7" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',up:'<path d="M12 3l8 9h-4.5v8h-7v-8H4z" fill="currentColor"/>',home:'<path d="M12 3L2.5 11.5H5.5V20h5v-5.5h3V20h5v-8.5h3z" fill="currentColor"/>'};function jt(s,e=""){const t=B("span",`icon ${e}`);return t.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${Mf[s]}</svg>`,t}const ri=(s,e="")=>B("span",`money ${e}`,jt("coin"),s);function Sn(s,e){s.classList.remove(e),s.offsetWidth,s.classList.add(e)}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Nc="187",Sf=0,Rl=1,bf=2,nr=1,wf=2,Ys=3,di=0,tn=1,pn=2,xs=0,ir=1,Cl=2,Ll=3,Pl=4,yu=5,fs=100,Tf=101,Ef=102,Af=103,Rf=104,Mu=200,io=201,Cf=202,Lf=203,Su=204,bu=205,Pf=206,If=207,Nf=208,Df=209,Uf=210,Ff=211,Of=212,kf=213,Bf=214,Da=0,Ua=1,Fa=2,hr=3,Oa=4,ka=5,Ba=6,za=7,wu=0,zf=1,Hf=2,li=0,Tu=1,Eu=2,Au=3,Ru=4,Cu=5,Lu=6,Co=7,Il="attached",Gf="detached",Pu=300,bs=301,ur=302,Wo=303,Xo=304,ws=1e3,zn=1001,mo=1002,At=1003,Iu=1004,Zs=1005,zt=1006,so=1007,Hn=1008,rn=1009,Nu=1010,Du=1011,dr=1012,Dc=1013,qn=1014,mn=1015,$n=1016,Uc=1017,Fc=1018,Ts=1020,Uu=35902,Fu=35899,Ou=1021,ku=1022,Tn=1023,Ei=1026,Ti=1027,Oc=1028,kc=1029,Wi=1030,Bc=1031,zc=1033,ro=33776,oo=33777,ao=33778,co=33779,Ha=35840,Ga=35841,Va=35842,Wa=35843,Xa=36196,qa=37492,$a=37496,Ka=37488,Ya=37489,go=37490,Za=37491,Ja=37808,Qa=37809,ja=37810,ec=37811,tc=37812,nc=37813,ic=37814,sc=37815,rc=37816,oc=37817,ac=37818,cc=37819,lc=37820,hc=37821,uc=36492,dc=36494,fc=36495,pc=36283,mc=36284,_o=36285,gc=36286,fr=2300,pr=2301,qo=2302,Nl=2303,Dl=2400,Ul=2401,Fl=2402,Vf=2500,Wf=0,Bu=1,_c=2,Xf=3200,xc=0,qf=1,ai="",Ut="srgb",an="srgb-linear",xo="linear",it="srgb",$o=7680,$f=519,Kf=512,Yf=513,Zf=514,zu=515,Jf=516,Qf=517,Hu=518,Gu=519,Vu=35044,Ol="300 es",En=2e3,mr=2001;function jf(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function ep(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function gr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function tp(){const s=gr("canvas");return s.style.display="block",s}const kl={};function vo(...s){const e="THREE."+s.shift();console.log(e,...s)}function Wu(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Le(...s){s=Wu(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Ne(...s){s=Wu(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function vs(...s){const e=s.join(" ");e in kl||(kl[e]=!0,Le(...s))}function np(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const ip={[Da]:Da,[Fa]:Ba,[Oa]:Oa,[hr]:ka,[Ua]:Ua,[Ba]:Fa,[za]:za,[ka]:hr};class $i{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Bl=1234567;const sr=Math.PI/180,Es=180/Math.PI;function Yn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wt[s&255]+Wt[s>>8&255]+Wt[s>>16&255]+Wt[s>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]).toLowerCase()}function Ke(s,e,t){return Math.max(e,Math.min(t,s))}function Hc(s,e){return(s%e+e)%e}function sp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function rp(s,e,t){return s!==e?(t-s)/(e-s):0}function rr(s,e,t){return(1-t)*s+t*e}function op(s,e,t,n){return rr(s,e,1-Math.exp(-t*n))}function ap(s,e=1){return e-Math.abs(Hc(s,e*2)-e)}function cp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function lp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function hp(s,e){return s+Math.floor(Math.random()*(e-s+1))}function up(s,e){return s+Math.random()*(e-s)}function dp(s){return s*(.5-Math.random())}function fp(s){s!==void 0&&(Bl=s);let e=Bl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function pp(s){return s*sr}function mp(s){return s*Es}function gp(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function _p(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Xu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function xp(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*d,a*l);break;case"YZY":s.set(c*d,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*d,a*h,a*l);break;case"XZX":s.set(a*h,c*m,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*m,a*l);break;case"ZYZ":s.set(c*m,c*f,a*h,a*l);break;default:Le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Lo(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gc(s,e){if(e.constructor===Float32Array)return s;const t=Lo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Vc(s,e){if(e.constructor===Float32Array)return s;const t=Lo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const Sr={DEG2RAD:sr,RAD2DEG:Es,generateUUID:Yn,clamp:Ke,euclideanModulo:Hc,mapLinear:sp,inverseLerp:rp,lerp:rr,damp:op,pingpong:ap,smoothstep:cp,smootherstep:lp,randInt:hp,randFloat:up,randFloatSpread:dp,seededRandom:fp,degToRad:pp,radToDeg:mp,isPowerOfTwo:gp,ceilPowerOfTwo:_p,floorPowerOfTwo:Xu,setQuaternionFromProperEuler:xp,normalize:Vc,denormalize:Gc},al=class al{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};al.prototype.isVector2=!0;let ke=al;class fi{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(u!==_||c!==d||l!==f||h!==m){let g=c*d+l*f+h*m+u*_;g<0&&(d=-d,f=-f,m=-m,_=-_,g=-g);let p=1-a;if(g<.9995){const v=Math.acos(g),b=Math.sin(v);p=Math.sin(p*v)/b,a=Math.sin(a*v)/b,c=c*p+d*a,l=l*p+f*a,h=h*p+m*a,u=u*p+_*a}else{c=c*p+d*a,l=l*p+f*a,h=h*p+m*a,u=u*p+_*a;const v=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=v,l*=v,h*=v,u*=v}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-a*f,e[t+2]=l*m+h*f+a*d-c*u,e[t+3]=h*m-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),f=c(i/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){const l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const cl=class cl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ko.copy(this).projectOnVector(e),this.sub(Ko)}reflect(e){return this.sub(Ko.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};cl.prototype.isVector3=!0;let D=cl;const Ko=new D,zl=new fi,ll=class ll{constructor(e,t,n,i,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],_=i[0],g=i[3],p=i[6],v=i[1],b=i[4],y=i[7],T=i[2],E=i[5],x=i[8];return r[0]=o*_+a*v+c*T,r[3]=o*g+a*b+c*E,r[6]=o*p+a*y+c*x,r[1]=l*_+h*v+u*T,r[4]=l*g+h*b+u*E,r[7]=l*p+h*y+u*x,r[2]=d*_+f*v+m*T,r[5]=d*g+f*b+m*E,r[8]=d*p+f*y+m*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=t*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=u*_,e[1]=(i*l-h*n)*_,e[2]=(a*n-i*o)*_,e[3]=d*_,e[4]=(h*t-i*c)*_,e[5]=(i*r-a*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return vs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yo.makeScale(e,t)),this}rotate(e){return vs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yo.makeRotation(-e)),this}translate(e,t){return vs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ll.prototype.isMatrix3=!0;let Fe=ll;const Yo=new Fe,Hl=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gl=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vp(){const s={enabled:!0,workingColorSpace:an,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===it&&(i.r=hi(i.r),i.g=hi(i.g),i.b=hi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===it&&(i.r=ys(i.r),i.g=ys(i.g),i.b=ys(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ai?xo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[an]:{primaries:e,whitePoint:n,transfer:xo,toXYZ:Hl,fromXYZ:Gl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:it,toXYZ:Hl,fromXYZ:Gl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),s}const $e=vp();function hi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ys(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Qi;class yp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Qi===void 0&&(Qi=gr("canvas")),Qi.width=e.width,Qi.height=e.height;const i=Qi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Qi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=gr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=hi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(hi(t[n]/255)*255):t[n]=hi(t[n]);return{data:t,width:e.width,height:e.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Mp=0;class Wc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=Yn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Zo(i[o].image)):r.push(Zo(i[o]))}else r=Zo(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Zo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?yp.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}let Sp=0;const Jo=new D;class Rt extends $i{constructor(e=Rt.DEFAULT_IMAGE,t=Rt.DEFAULT_MAPPING,n=zn,i=zn,r=zt,o=Hn,a=Tn,c=rn,l=Rt.DEFAULT_ANISOTROPY,h=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Yn(),this.name="",this.source=new Wc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jo).x}get height(){return this.source.getSize(Jo).y}get depth(){return this.source.getSize(Jo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Le(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Le(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ws:e.x=e.x-Math.floor(e.x);break;case zn:e.x=e.x<0?0:1;break;case mo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ws:e.y=e.y-Math.floor(e.y);break;case zn:e.y=e.y<0?0:1;break;case mo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rt.DEFAULT_IMAGE=null;Rt.DEFAULT_MAPPING=Pu;Rt.DEFAULT_ANISOTROPY=1;const hl=class hl{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(l+1)/2,y=(f+1)/2,T=(p+1)/2,E=(h+d)/4,x=(u+_)/4,w=(m+g)/4;return b>y&&b>T?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=E/n,r=x/n):y>T?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=E/i,r=w/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=x/r,i=w/r),this.set(n,i,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hl.prototype.isVector4=!0;let ot=hl;class bp extends $i{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t),this.textures=[];const i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Rt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Wc(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vn extends bp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class qu extends Rt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=At,this.minFilter=At,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class wp extends Rt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=At,this.minFilter=At,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Ao=class Ao{constructor(e,t,n,i,r,o,a,c,l,h,u,d,f,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,d,f,m,_,g)}set(e,t,n,i,r,o,a,c,l,h,u,d,f,m,_,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ao().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,i=1/ji.setFromMatrixColumn(e,0).length(),r=1/ji.setFromMatrixColumn(e,1).length(),o=1/ji.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=o*h,f=o*u,m=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){const d=c*h,f=c*u,m=l*h,_=l*u;t[0]=d+_*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){const d=c*h,f=c*u,m=l*h,_=l*u;t[0]=d-_*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const d=o*h,f=o*u,m=a*h,_=a*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,f=o*l,m=a*c,_=a*l;t[0]=c*h,t[4]=_-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-_*u}else if(e.order==="XZY"){const d=o*c,f=o*l,m=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tp,e,Ep)}lookAt(e,t,n){const i=this.elements;return nn.subVectors(e,t),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),gi.crossVectors(n,nn),gi.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),gi.crossVectors(n,nn)),gi.normalize(),Ar.crossVectors(nn,gi),i[0]=gi.x,i[4]=Ar.x,i[8]=nn.x,i[1]=gi.y,i[5]=Ar.y,i[9]=nn.y,i[2]=gi.z,i[6]=Ar.z,i[10]=nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],v=n[3],b=n[7],y=n[11],T=n[15],E=i[0],x=i[4],w=i[8],I=i[12],C=i[1],N=i[5],F=i[9],q=i[13],P=i[2],V=i[6],Z=i[10],G=i[14],ie=i[3],$=i[7],ee=i[11],ne=i[15];return r[0]=o*E+a*C+c*P+l*ie,r[4]=o*x+a*N+c*V+l*$,r[8]=o*w+a*F+c*Z+l*ee,r[12]=o*I+a*q+c*G+l*ne,r[1]=h*E+u*C+d*P+f*ie,r[5]=h*x+u*N+d*V+f*$,r[9]=h*w+u*F+d*Z+f*ee,r[13]=h*I+u*q+d*G+f*ne,r[2]=m*E+_*C+g*P+p*ie,r[6]=m*x+_*N+g*V+p*$,r[10]=m*w+_*F+g*Z+p*ee,r[14]=m*I+_*q+g*G+p*ne,r[3]=v*E+b*C+y*P+T*ie,r[7]=v*x+b*N+y*V+T*$,r[11]=v*w+b*F+y*Z+T*ee,r[15]=v*I+b*q+y*G+T*ne,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],_=e[7],g=e[11],p=e[15],v=c*f-l*d,b=a*f-l*u,y=a*d-c*u,T=o*f-l*h,E=o*d-c*h,x=o*u-a*h;return t*(_*v-g*b+p*y)-n*(m*v-g*T+p*E)+i*(m*b-_*T+p*x)-r*(m*y-_*E+g*x)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-n*(r*h-a*c)+i*(r*l-o*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],_=e[13],g=e[14],p=e[15],v=t*a-n*o,b=t*c-i*o,y=t*l-r*o,T=n*c-i*a,E=n*l-r*a,x=i*l-r*c,w=h*_-u*m,I=h*g-d*m,C=h*p-f*m,N=u*g-d*_,F=u*p-f*_,q=d*p-f*g,P=v*q-b*F+y*N+T*C-E*I+x*w;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/P;return e[0]=(a*q-c*F+l*N)*V,e[1]=(i*F-n*q-r*N)*V,e[2]=(_*x-g*E+p*T)*V,e[3]=(d*E-u*x-f*T)*V,e[4]=(c*C-o*q-l*I)*V,e[5]=(t*q-i*C+r*I)*V,e[6]=(g*y-m*x-p*b)*V,e[7]=(h*x-d*y+f*b)*V,e[8]=(o*F-a*C+l*w)*V,e[9]=(n*C-t*F-r*w)*V,e[10]=(m*E-_*y+p*v)*V,e[11]=(u*y-h*E-f*v)*V,e[12]=(a*I-o*N-c*w)*V,e[13]=(t*N-n*I+i*w)*V,e[14]=(_*b-m*T-g*v)*V,e[15]=(h*T-u*b+d*v)*V,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,_=o*h,g=o*u,p=a*u,v=c*l,b=c*h,y=c*u,T=n.x,E=n.y,x=n.z;return i[0]=(1-(_+p))*T,i[1]=(f+y)*T,i[2]=(m-b)*T,i[3]=0,i[4]=(f-y)*E,i[5]=(1-(d+p))*E,i[6]=(g+v)*E,i[7]=0,i[8]=(m+b)*x,i[9]=(g-v)*x,i[10]=(1-(d+_))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=ji.set(i[0],i[1],i[2]).length();const a=ji.set(i[4],i[5],i[6]).length(),c=ji.set(i[8],i[9],i[10]).length();r<0&&(o=-o),xn.copy(this);const l=1/o,h=1/a,u=1/c;return xn.elements[0]*=l,xn.elements[1]*=l,xn.elements[2]*=l,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=u,xn.elements[9]*=u,xn.elements[10]*=u,t.setFromRotationMatrix(xn),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,i,r,o,a=En,c=!1){const l=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i);let m,_;if(c)m=r/(o-r),_=o*r/(o-r);else if(a===En)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===mr)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=En,c=!1){const l=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i);let m,_;if(c)m=1/(o-r),_=o/(o-r);else if(a===En)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===mr)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ao.prototype.isMatrix4=!0;let He=Ao;const ji=new D,xn=new He,Tp=new D(0,0,0),Ep=new D(1,1,1),gi=new D,Ar=new D,nn=new D,Vl=new He,Wl=new fi;class Ai{constructor(e=0,t=0,n=0,i=Ai.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wl.setFromEuler(this),this.setFromQuaternion(Wl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ai.DEFAULT_ORDER="XYZ";class $u{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ap=0;const Xl=new D,es=new fi,jn=new He,Rr=new D,Os=new D,Rp=new D,Cp=new fi,ql=new D(1,0,0),$l=new D(0,1,0),Kl=new D(0,0,1),Yl={type:"added"},Lp={type:"removed"},ts={type:"childadded",child:null},Qo={type:"childremoved",child:null};class ft extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ft.DEFAULT_UP.clone();const e=new D,t=new Ai,n=new fi,i=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new He},normalMatrix:{value:new Fe}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=ft.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $u,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return es.setFromAxisAngle(e,t),this.quaternion.multiply(es),this}rotateOnWorldAxis(e,t){return es.setFromAxisAngle(e,t),this.quaternion.premultiply(es),this}rotateX(e){return this.rotateOnAxis(ql,e)}rotateY(e){return this.rotateOnAxis($l,e)}rotateZ(e){return this.rotateOnAxis(Kl,e)}translateOnAxis(e,t){return Xl.copy(e).applyQuaternion(this.quaternion),this.position.add(Xl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ql,e)}translateY(e){return this.translateOnAxis($l,e)}translateZ(e){return this.translateOnAxis(Kl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Rr.copy(e):Rr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(Os,Rr,this.up):jn.lookAt(Rr,Os,this.up),this.quaternion.setFromRotationMatrix(jn),i&&(jn.extractRotation(i.matrixWorld),es.setFromRotationMatrix(jn),this.quaternion.premultiply(es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ne("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yl),ts.child=e,this.dispatchEvent(ts),ts.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lp),Qo.child=e,this.dispatchEvent(Qo),Qo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yl),ts.child=e,this.dispatchEvent(ts),ts.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,e,Rp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,Cp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}ft.DEFAULT_UP=new D(0,1,0);ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class et extends ft{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Pp={type:"move"};class jo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Pp)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function ea(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Me{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=$e.workingColorSpace){if(e=Hc(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ea(o,r,e+1/3),this.g=ea(o,r,e),this.b=ea(o,r,e-1/3)}return $e.colorSpaceToWorking(this,i),this}setStyle(e,t=Ut){function n(r){r!==void 0&&parseFloat(r)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Le("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){const n=Ku[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hi(e.r),this.g=hi(e.g),this.b=hi(e.b),this}copyLinearToSRGB(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return $e.workingToColorSpace(Xt.copy(this),e),Math.round(Ke(Xt.r*255,0,255))*65536+Math.round(Ke(Xt.g*255,0,255))*256+Math.round(Ke(Xt.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(Xt.copy(this),t);const n=Xt.r,i=Xt.g,r=Xt.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=Ut){$e.workingToColorSpace(Xt.copy(this),e);const t=Xt.r,n=Xt.g,i=Xt.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(Cr);const n=rr(_i.h,Cr.h,t),i=rr(_i.s,Cr.s,t),r=rr(_i.l,Cr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xt=new Me;Me.NAMES=Ku;class vc extends ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const vn=new D,ei=new D,ta=new D,ti=new D,ns=new D,is=new D,Zl=new D,na=new D,ia=new D,sa=new D,ra=new ot,oa=new ot,aa=new ot;class bn{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),vn.subVectors(e,t),i.cross(vn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){vn.subVectors(i,t),ei.subVectors(n,t),ta.subVectors(e,t);const o=vn.dot(vn),a=vn.dot(ei),c=vn.dot(ta),l=ei.dot(ei),h=ei.dot(ta),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ti.x),c.addScaledVector(o,ti.y),c.addScaledVector(a,ti.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return ra.setScalar(0),oa.setScalar(0),aa.setScalar(0),ra.fromBufferAttribute(e,t),oa.fromBufferAttribute(e,n),aa.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(ra,r.x),o.addScaledVector(oa,r.y),o.addScaledVector(aa,r.z),o}static isFrontFacing(e,t,n,i){return vn.subVectors(n,t),ei.subVectors(e,t),vn.cross(ei).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),vn.cross(ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return bn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return bn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;ns.subVectors(i,n),is.subVectors(r,n),na.subVectors(e,n);const c=ns.dot(na),l=is.dot(na);if(c<=0&&l<=0)return t.copy(n);ia.subVectors(e,i);const h=ns.dot(ia),u=is.dot(ia);if(h>=0&&u<=h)return t.copy(i);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(n).addScaledVector(ns,o);sa.subVectors(e,r);const f=ns.dot(sa),m=is.dot(sa);if(m>=0&&f<=m)return t.copy(r);const _=f*l-c*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(is,a);const g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Zl.subVectors(r,i),a=(u-h)/(u-h+(f-m)),t.copy(i).addScaledVector(Zl,a);const p=1/(g+_+d);return o=_*p,a=d*p,t.copy(n).addScaledVector(ns,o).addScaledVector(is,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Cn{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,yn):yn.fromBufferAttribute(r,o),yn.applyMatrix4(e.matrixWorld),this.expandByPoint(yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Lr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lr.copy(n.boundingBox)),Lr.applyMatrix4(e.matrixWorld),this.union(Lr)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yn),yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ks),Pr.subVectors(this.max,ks),ss.subVectors(e.a,ks),rs.subVectors(e.b,ks),os.subVectors(e.c,ks),xi.subVectors(rs,ss),vi.subVectors(os,rs),Ii.subVectors(ss,os);let t=[0,-xi.z,xi.y,0,-vi.z,vi.y,0,-Ii.z,Ii.y,xi.z,0,-xi.x,vi.z,0,-vi.x,Ii.z,0,-Ii.x,-xi.y,xi.x,0,-vi.y,vi.x,0,-Ii.y,Ii.x,0];return!ca(t,ss,rs,os,Pr)||(t=[1,0,0,0,1,0,0,0,1],!ca(t,ss,rs,os,Pr))?!1:(Ir.crossVectors(xi,vi),t=[Ir.x,Ir.y,Ir.z],ca(t,ss,rs,os,Pr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ni=[new D,new D,new D,new D,new D,new D,new D,new D],yn=new D,Lr=new Cn,ss=new D,rs=new D,os=new D,xi=new D,vi=new D,Ii=new D,ks=new D,Pr=new D,Ir=new D,Ni=new D;function ca(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ni.fromArray(s,r);const a=i.x*Math.abs(Ni.x)+i.y*Math.abs(Ni.y)+i.z*Math.abs(Ni.z),c=e.dot(Ni),l=t.dot(Ni),h=n.dot(Ni);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const bt=new D,Nr=new ke;let Ip=0;class Ft extends $i{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ip++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vu,this.updateRanges=[],this.gpuType=mn,this.version=0,this._normalizationScale=e!==void 0?Lo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Nr.fromBufferAttribute(this,t),Nr.applyMatrix3(e),this.setXY(t,Nr.x,Nr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Gc(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vc(e,this.array)}}class Yu extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Zu extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class rt extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Np=new Cn,Bs=new D,la=new D;class Zn{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Np.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bs.subVectors(e,this.center);const t=Bs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Bs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(la.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bs.copy(e.center).add(la)),this.expandByPoint(Bs.copy(e.center).sub(la))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Dp=0;const dn=new He,ha=new ft,as=new D,sn=new Cn,zs=new Cn,Dt=new D;class Mt extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jf(e)?Zu:Yu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Fe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,n){return dn.makeTranslation(e,t,n),this.applyMatrix4(dn),this}scale(e,t,n){return dn.makeScale(e,t,n),this.applyMatrix4(dn),this}lookAt(e){return ha.lookAt(e),ha.updateMatrix(),this.applyMatrix4(ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];zs.setFromBufferAttribute(a),this.morphTargetsRelative?(Dt.addVectors(sn.min,zs.min),sn.expandByPoint(Dt),Dt.addVectors(sn.max,zs.max),sn.expandByPoint(Dt)):(sn.expandByPoint(zs.min),sn.expandByPoint(zs.max))}sn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Dt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Dt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Dt.fromBufferAttribute(a,l),c&&(as.fromBufferAttribute(e,l),Dt.add(as)),i=Math.max(i,n.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ft(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new D,c[I]=new D;const h=new D,u=new D,d=new D,f=new ke,m=new ke,_=new ke,g=new D,p=new D;function v(I,C,N){l[I]=l[C]=l[N]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,N),f.fromBufferAttribute(r,I),m.fromBufferAttribute(r,C),_.fromBufferAttribute(r,N),u.sub(h),d.sub(h),m.sub(f),_.sub(f);const F=1/(m.x*_.y-_.x*m.y);isFinite(F)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(F),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(F),a[I].add(g),a[C].add(g),a[N].add(g),c[I].add(p),c[C].add(p),c[N].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let I=0,C=b.length;I<C;++I){const N=b[I],F=N.start,q=N.count;for(let P=F,V=F+q;P<V;P+=3)v(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const y=new D,T=new D,E=new D,x=new D;function w(I){E.fromBufferAttribute(i,I),x.copy(E);const C=a[I];y.copy(C),y.sub(E.multiplyScalar(E.dot(C))).normalize(),T.crossVectors(x,C);const F=T.dot(c[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,F)}for(let I=0,C=n.count;I<C;++I)l[I]&&w(I);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){const m=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,m=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new Ft(d,h,u)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Mt,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Up{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Vu,this.updateRanges=[],this.version=0,this.uuid=Yn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Jl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Jl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Jl(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Yn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const Kt=new D;class Xc{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Lo(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){vo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Xc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){vo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Gc(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vc(e,this.data.array)}}const ua=new D,Fp=new D,Op=new Fe;class bi{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=ua.subVectors(n,t).cross(Fp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const i=e.delta(ua),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Op.getNormalMatrix(e),i=this.coplanarPoint(ua).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let kp=0;class Wn extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Yn(),this.name="",this.type="Material",this.blending=ir,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Su,this.blendDst=bu,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$f,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$o,this.stencilZFail=$o,this.stencilZPass=$o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Le(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Le(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Me().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new bi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ke().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ii=new D,da=new D,Dr=new D,Ur=new D;class Po{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){da.copy(e).add(t).multiplyScalar(.5),Dr.copy(t).sub(e).normalize(),Ur.copy(this.origin).sub(da);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Dr),a=Ur.dot(this.direction),c=-Ur.dot(Dr),l=Ur.lengthSq(),h=Math.abs(1-o*o);let u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){const _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(da).addScaledVector(Dr,d),f}intersectSphere(e,t){if(e.radius<0)return null;ii.subVectors(e.center,this.origin);const n=ii.dot(this.direction),i=ii.dot(ii)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,n,i,r){const o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,m=t.x-o.x,_=t.y-o.y,g=t.z-o.z,p=n.x-o.x,v=n.y-o.y,b=n.z-o.z,y=Math.abs(c),T=Math.abs(l),E=Math.abs(h);let x,w,I,C,N,F,q,P,V,Z,G,ie;if(y>=T&&y>=E?(I=c,F=u,V=m,ie=p,c>=0?(x=l,w=h,C=d,N=f,q=_,P=g,Z=v,G=b):(x=h,w=l,C=f,N=d,q=g,P=_,Z=b,G=v)):T>=E?(I=l,F=d,V=_,ie=v,l>=0?(x=h,w=c,C=f,N=u,q=g,P=m,Z=b,G=p):(x=c,w=h,C=u,N=f,q=m,P=g,Z=p,G=b)):(I=h,F=f,V=g,ie=b,h>=0?(x=c,w=l,C=u,N=d,q=m,P=_,Z=p,G=v):(x=l,w=c,C=d,N=u,q=_,P=m,Z=v,G=p)),I===0)return null;const $=x/I,ee=w/I,ne=1/I,be=C-$*F,W=N-ee*F,z=q-$*V,te=P-ee*V,ce=Z-$*ie,ve=G-ee*ie,oe=ce*te-ve*z,Re=be*ve-W*ce,Xe=z*W-te*be;if(i){if(oe<0||Re<0||Xe<0)return null}else if((oe<0||Re<0||Xe<0)&&(oe>0||Re>0||Xe>0))return null;const Ee=oe+Re+Xe;if(Ee===0)return null;const je=ne*(oe*F+Re*V+Xe*ie);return(Ee>0?je<0:je>0)?null:this.at(je/Ee,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class on extends Wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=wu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ql=new He,Di=new Po,Fr=new Zn,jl=new D,Or=new D,kr=new D,Br=new D,fa=new D,zr=new D,eh=new D,Hr=new D;class Ge extends ft{constructor(e=new Mt,t=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){zr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(fa.fromBufferAttribute(u,e),o?zr.addScaledVector(fa,h):zr.addScaledVector(fa.sub(t),h))}t.add(zr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fr.copy(n.boundingSphere),Fr.applyMatrix4(r),Di.copy(e.ray).recast(e.near),!(Fr.containsPoint(Di.origin)===!1&&(Di.intersectSphere(Fr,jl)===null||Di.origin.distanceToSquared(jl)>(e.far-e.near)**2))&&(Ql.copy(r).invert(),Di.copy(e.ray).applyMatrix4(Ql),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Di)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=o[g.materialIndex],v=Math.max(g.start,f.start),b=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,T=b;y<T;y+=3){const E=a.getX(y),x=a.getX(y+1),w=a.getX(y+2);i=Gr(this,p,e,n,l,h,u,E,x,w),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const v=a.getX(g),b=a.getX(g+1),y=a.getX(g+2);i=Gr(this,o,e,n,l,h,u,v,b,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=o[g.materialIndex],v=Math.max(g.start,f.start),b=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,T=b;y<T;y+=3){const E=y,x=y+1,w=y+2;i=Gr(this,p,e,n,l,h,u,E,x,w),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const v=g,b=g+1,y=g+2;i=Gr(this,o,e,n,l,h,u,v,b,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function Bp(s,e,t,n,i,r,o,a){let c;if(e.side===tn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===di,a),c===null)return null;Hr.copy(a),Hr.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Hr);return l<t.near||l>t.far?null:{distance:l,point:Hr.clone(),object:s}}function Gr(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Or),s.getVertexPosition(c,kr),s.getVertexPosition(l,Br);const h=Bp(s,e,t,n,Or,kr,Br,eh);if(h){const u=new D;bn.getBarycoord(eh,Or,kr,Br,u),i&&(h.uv=bn.getInterpolatedAttribute(i,a,c,l,u,new ke)),r&&(h.uv1=bn.getInterpolatedAttribute(r,a,c,l,u,new ke)),o&&(h.normal=bn.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new D,materialIndex:0};bn.getNormal(Or,kr,Br,d.normal),h.face=d,h.barycoord=u}return h}const Hs=new ot,th=new ot,nh=new ot,zp=new ot,ih=new He,Vr=new D,pa=new Zn,sh=new He,ma=new Po;class Hp extends Ge{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Il,this.bindMatrix=new He,this.bindMatrixInverse=new He,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Cn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vr),this.boundingBox.expandByPoint(Vr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Zn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vr),this.boundingSphere.expandByPoint(Vr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pa.copy(this.boundingSphere),pa.applyMatrix4(i),e.ray.intersectsSphere(pa)!==!1&&(sh.copy(i).invert(),ma.copy(e.ray).applyMatrix4(sh),!(this.boundingBox!==null&&ma.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ma)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ot,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Il?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Gf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Le("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;th.fromBufferAttribute(i.attributes.skinIndex,e),nh.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Hs.copy(t),t.set(0,0,0,0)):(Hs.set(t.x,t.y,t.z,1),t.set(0,0,0)),Hs.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const o=nh.getComponent(r);if(o!==0){const a=th.getComponent(r);ih.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(zp.copy(Hs).applyMatrix4(ih),o)}}return t.isVector4&&(t.w=Hs.w),t.applyMatrix4(this.bindMatrixInverse)}}class Ju extends ft{constructor(){super(),this.isBone=!0,this.type="Bone"}}class qc extends Rt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=At,h=At,u,d){super(null,o,a,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const rh=new He,Gp=new He;class $c{constructor(e=[],t=[]){this.uuid=Yn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Le("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new He)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new He;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:Gp;rh.multiplyMatrices(a,t[r]),rh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new $c(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new qc(t,e,e,Tn,mn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(Le("Skeleton: No bone found with UUID:",r),o=new Ju),this.bones.push(o),this.boneInverses.push(new He().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class _r extends Ft{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const cs=new He,oh=new He,Wr=[],ah=new Cn,Vp=new He,Gs=new Ge,Vs=new Zn;class Wp extends Ge{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _r(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Vp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cs),ah.copy(e.boundingBox).applyMatrix4(cs),this.boundingBox.union(ah)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cs),Vs.copy(e.boundingSphere).applyMatrix4(cs),this.boundingSphere.union(Vs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vs.copy(this.boundingSphere),Vs.applyMatrix4(n),e.ray.intersectsSphere(Vs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,cs),oh.multiplyMatrices(n,cs),Gs.matrixWorld=oh,Gs.raycast(e,Wr);for(let o=0,a=Wr.length;o<a;o++){const c=Wr[o];c.instanceId=r,c.object=this,t.push(c)}Wr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new _r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new qc(new Float32Array(i*this.count),i,this.count,Oc,mn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ui=new Zn,Xp=new ke(.5,.5),Xr=new D;class xr{constructor(e=new bi,t=new bi,n=new bi,i=new bi,r=new bi,o=new bi){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=En,n=!1){const i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],_=r[9],g=r[10],p=r[11],v=r[12],b=r[13],y=r[14],T=r[15];if(i[0].setComponents(l-o,f-h,p-m,T-v).normalize(),i[1].setComponents(l+o,f+h,p+m,T+v).normalize(),i[2].setComponents(l+a,f+u,p+_,T+b).normalize(),i[3].setComponents(l-a,f-u,p-_,T-b).normalize(),n)i[4].setComponents(c,d,g,y).normalize(),i[5].setComponents(l-c,f-d,p-g,T-y).normalize();else if(i[4].setComponents(l-c,f-d,p-g,T-y).normalize(),t===En)i[5].setComponents(l+c,f+d,p+g,T+y).normalize();else if(t===mr)i[5].setComponents(c,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(e){Ui.center.set(0,0,0);const t=Xp.distanceTo(e.center);return Ui.radius=.7071067811865476+t,Ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Xr.x=i.normal.x>0?e.max.x:e.min.x,Xr.y=i.normal.y>0?e.max.y:e.min.y,Xr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Xr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ch=new He;class Kc{constructor(){this.coordinateSystem=En,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){const r=t[i];ch.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new xr),n[i].setFromProjectionMatrix(ch,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new xr),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new Kc().copy(this)}}class Qu extends Wn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const yo=new D,Mo=new D,lh=new He,Ws=new Po,qr=new Zn,ga=new D,hh=new D;class Yc extends ft{constructor(e=new Mt,t=new Qu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)yo.fromBufferAttribute(t,i-1),Mo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=yo.distanceTo(Mo);e.setAttribute("lineDistance",new rt(n,1))}else Le("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(i),qr.radius+=r,e.ray.intersectsSphere(qr)===!1)return;lh.copy(i).invert(),Ws.copy(e.ray).applyMatrix4(lh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=l){const p=h.getX(_),v=h.getX(_+1),b=$r(this,e,Ws,c,p,v,_);b&&t.push(b)}if(this.isLineLoop){const _=h.getX(m-1),g=h.getX(f),p=$r(this,e,Ws,c,_,g,m-1);p&&t.push(p)}}else{const f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=l){const p=$r(this,e,Ws,c,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){const _=$r(this,e,Ws,c,m-1,f,m-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function $r(s,e,t,n,i,r,o){const a=s.geometry.attributes.position;if(yo.fromBufferAttribute(a,i),Mo.fromBufferAttribute(a,r),t.distanceSqToSegment(yo,Mo,ga,hh)>n)return;ga.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(ga);if(!(l<e.near||l>e.far))return{distance:l,point:hh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const uh=new D,dh=new D;class qp extends Yc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)uh.fromBufferAttribute(t,i),dh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+uh.distanceTo(dh);e.setAttribute("lineDistance",new rt(n,1))}else Le("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class $p extends Yc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class ju extends Wn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const fh=new He,yc=new Po,Kr=new Zn,Yr=new D;class ed extends ft{constructor(e=new Mt,t=new ju){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(i),Kr.radius+=r,e.ray.intersectsSphere(Kr)===!1)return;fh.copy(i).invert(),yc.copy(e.ray).applyMatrix4(fh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,_=f;m<_;m++){const g=l.getX(m);Yr.fromBufferAttribute(u,g),ph(Yr,g,c,i,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,_=f;m<_;m++)Yr.fromBufferAttribute(u,m),ph(Yr,m,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ph(s,e,t,n,i,r,o){const a=yc.distanceSqToPoint(s);if(a<t){const c=new D;yc.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class td extends Rt{constructor(e=[],t=bs,n,i,r,o,a,c,l,h){super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Kp extends Rt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class As extends Rt{constructor(e,t,n=qn,i,r,o,a=At,c=At,l,h=Ei,u=1){if(h!==Ei&&h!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class nd extends As{constructor(e,t=qn,n=bs,i,r,o=At,a=At,c,l=Ei){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class id extends Rt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ki extends Mt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(u,2));function m(_,g,p,v,b,y,T,E,x,w,I){const C=y/x,N=T/w,F=y/2,q=T/2,P=E/2,V=x+1,Z=w+1;let G=0,ie=0;const $=new D;for(let ee=0;ee<Z;ee++){const ne=ee*N-q;for(let be=0;be<V;be++){const W=be*C-F;$[_]=W*v,$[g]=ne*b,$[p]=P,l.push($.x,$.y,$.z),$[_]=0,$[g]=0,$[p]=E>0?1:-1,h.push($.x,$.y,$.z),u.push(be/x),u.push(1-ee/w),G+=1}}for(let ee=0;ee<w;ee++)for(let ne=0;ne<x;ne++){const be=d+ne+V*ee,W=d+ne+V*(ee+1),z=d+(ne+1)+V*(ee+1),te=d+(ne+1)+V*ee;c.push(be,W,te),c.push(W,z,te),ie+=6}a.addGroup(f,ie,I),f+=ie,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ki(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Io extends Mt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new D,h=new ke;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*i;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(a,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Io(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ri extends Mt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let m=0;const _=[],g=n/2;let p=0;v(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(f,2));function v(){const y=new D,T=new D;let E=0;const x=(t-e)/n;for(let w=0;w<=r;w++){const I=[],C=w/r,N=C*(t-e)+e;for(let F=0;F<=i;F++){const q=F/i,P=q*c+a,V=Math.sin(P),Z=Math.cos(P);T.x=N*V,T.y=-C*n+g,T.z=N*Z,u.push(T.x,T.y,T.z),y.set(V,x,Z).normalize(),d.push(y.x,y.y,y.z),f.push(q,1-C),I.push(m++)}_.push(I)}for(let w=0;w<i;w++)for(let I=0;I<r;I++){const C=_[I][w],N=_[I+1][w],F=_[I+1][w+1],q=_[I][w+1];(e>0||I!==0)&&(h.push(C,N,q),E+=3),(t>0||I!==r-1)&&(h.push(N,F,q),E+=3)}l.addGroup(p,E,0),p+=E}function b(y){const T=m,E=new ke,x=new D;let w=0;const I=y===!0?e:t,C=y===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,g*C,0),d.push(0,C,0),f.push(.5,.5),m++;const N=m;for(let F=0;F<=i;F++){const P=F/i*c+a,V=Math.cos(P),Z=Math.sin(P);x.x=I*Z,x.y=g*C,x.z=I*V,u.push(x.x,x.y,x.z),d.push(0,C,0),E.x=V*.5+.5,E.y=Z*.5*C+.5,f.push(E.x,E.y),m++}for(let F=0;F<i;F++){const q=T+F,P=N+F;y===!0?h.push(P,P+1,q):h.push(P+1,P,q),w+=3}l.addGroup(p,w,y===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ri(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Yi extends Ri{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Yi(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Zc extends Mt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(r.slice(),3)),this.setAttribute("uv",new rt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const b=new D,y=new D,T=new D;for(let E=0;E<t.length;E+=3)f(t[E+0],b),f(t[E+1],y),f(t[E+2],T),c(b,y,T,v)}function c(v,b,y,T){const E=T+1,x=[];for(let w=0;w<=E;w++){x[w]=[];const I=v.clone().lerp(y,w/E),C=b.clone().lerp(y,w/E),N=E-w;for(let F=0;F<=N;F++)F===0&&w===E?x[w][F]=I:x[w][F]=I.clone().lerp(C,F/N)}for(let w=0;w<E;w++)for(let I=0;I<2*(E-w)-1;I++){const C=Math.floor(I/2);I%2===0?(d(x[w][C+1]),d(x[w+1][C]),d(x[w][C])):(d(x[w][C+1]),d(x[w+1][C+1]),d(x[w+1][C]))}}function l(v){const b=new D;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(v),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function h(){const v=new D;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];const y=g(v)/2/Math.PI+.5,T=p(v)/Math.PI+.5;o.push(y,1-T)}m(),u()}function u(){for(let v=0;v<o.length;v+=6){const b=o[v+0],y=o[v+2],T=o[v+4],E=Math.max(b,y,T),x=Math.min(b,y,T);E>.9&&x<.1&&(b<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,b){const y=v*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function m(){const v=new D,b=new D,y=new D,T=new D,E=new ke,x=new ke,w=new ke;for(let I=0,C=0;I<r.length;I+=9,C+=6){v.set(r[I+0],r[I+1],r[I+2]),b.set(r[I+3],r[I+4],r[I+5]),y.set(r[I+6],r[I+7],r[I+8]),E.set(o[C+0],o[C+1]),x.set(o[C+2],o[C+3]),w.set(o[C+4],o[C+5]),T.copy(v).add(b).add(y).divideScalar(3);const N=g(T);_(E,C+0,v,N),_(x,C+2,b,N),_(w,C+4,y,N)}}function _(v,b,y,T){T<0&&v.x===1&&(o[b]=v.x-1),y.x===0&&y.z===0&&(o[b]=T/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zc(e.vertices,e.indices,e.radius,e.detail)}}class Jc extends Zc{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Jc(e.radius,e.detail)}}class Zi extends Mt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,d=t/c,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const v=p*d-o;for(let b=0;b<l;b++){const y=b*u-r;m.push(y,-v,0),_.push(0,0,1),g.push(b/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){const b=v+l*p,y=v+l*(p+1),T=v+1+l*(p+1),E=v+1+l*p;f.push(b,y,E),f.push(y,T,E)}this.setIndex(f),this.setAttribute("position",new rt(m,3)),this.setAttribute("normal",new rt(_,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Qc extends Mt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],h=[];let u=e;const d=(t-e)/i,f=new D,m=new ke;for(let _=0;_<=i;_++){for(let g=0;g<=n;g++){const p=r+g/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let _=0;_<i;_++){const g=_*(n+1);for(let p=0;p<n;p++){const v=p+g,b=v,y=v+n+1,T=v+n+2,E=v+1;a.push(b,y,E),a.push(y,T,E)}}this.setIndex(a),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qc(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Xi extends Mt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new D,d=new D,f=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const v=[],b=p/n,y=o+b*a,T=e*Math.cos(y),E=Math.sqrt(e*e-T*T);let x=0;p===0&&o===0?x=.5/t:p===n&&c===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){const I=w/t,C=i+I*r;u.x=-E*Math.cos(C),u.y=T,u.z=E*Math.sin(C),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(I+x,1-b),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){const b=h[p][v+1],y=h[p][v],T=h[p+1][v],E=h[p+1][v+1];(p!==0||o>0)&&f.push(b,y,E),(p!==n-1||c<Math.PI)&&f.push(y,T,E)}this.setIndex(f),this.setAttribute("position",new rt(m,3)),this.setAttribute("normal",new rt(_,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class No extends Mt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);const c=[],l=[],h=[],u=[],d=new D,f=new D,m=new D;for(let _=0;_<=n;_++){const g=o+_/n*a;for(let p=0;p<=i;p++){const v=p/i*r;f.x=(e+t*Math.cos(g))*Math.cos(v),f.y=(e+t*Math.cos(g))*Math.sin(v),f.z=t*Math.sin(g),l.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(p/i),u.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=i;g++){const p=(i+1)*_+g-1,v=(i+1)*(_-1)+g-1,b=(i+1)*(_-1)+g,y=(i+1)*_+g;c.push(p,v,y),c.push(v,b,y)}this.setIndex(c),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new No(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Rs(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];if(mh(i))i.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(mh(i[0])){const r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Yt(s){const e={};for(let t=0;t<s.length;t++){const n=Rs(s[t]);for(const i in n)e[i]=n[i]}return e}function mh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Yp(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function sd(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}const Zp={clone:Rs,merge:Yt};var Jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Kn extends Wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jp,this.fragmentShader=Qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rs(e.uniforms),this.uniformsGroups=Yp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Me().setHex(i.value);break;case"v2":this.uniforms[n].value=new ke().fromArray(i.value);break;case"v3":this.uniforms[n].value=new D().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ot().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Fe().fromArray(i.value);break;case"m4":this.uniforms[n].value=new He().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class jp extends Kn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Jn extends Wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xc,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ln extends Jn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ke(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return vs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){vs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class em extends Wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class tm extends Wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function wi(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Js(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function nm(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function gh(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function im(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class Ps{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class sm extends Ps{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dl,endingEnd:Dl}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ul:r=e,a=2*t-n;break;case Fl:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ul:o=e,c=2*n-t;break;case Fl:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),_=m*m,g=_*m,p=-d*g+2*d*_-d*m,v=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,b=(-1-f)*g+(1.5+f)*_+.5*m,y=f*g-f*_;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+v*o[l+T]+b*o[c+T]+y*o[u+T];return r}}class rm extends Ps{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}}class om extends Ps{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class am extends Ps{interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){const m=(n-t)/(i-t),_=1-m;for(let g=0;g!==a;++g)r[g]=o[l+g]*_+o[c+g]*m;return r}const d=a*2,f=e-1;for(let m=0;m!==a;++m){const _=o[l+m],g=o[c+m],p=f*d+m*2,v=u[p],b=u[p+1],y=e*d+m*2,T=h[y],E=h[y+1],x=lm(n,t,v,T,i);r[m]=rd(x,_,b,E,g)}return r}}function rd(s,e,t,n,i){const r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function cm(s,e,t,n,i){const r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function lm(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){const a=rd(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;const c=cm(r,e,t,n,i);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}class Pn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wi(t,this.TimeBufferType),this.values=wi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wi(e.times,Array),values:wi(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Js(e.settings)&&(n.settings={inTangents:wi(e.settings.inTangents,Array),outTangents:wi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new om(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new am(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fr:t=this.InterpolantFactoryMethodDiscrete;break;case pr:t=this.InterpolantFactoryMethodLinear;break;case qo:t=this.InterpolantFactoryMethodSmooth;break;case Nl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Le("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fr;case this.InterpolantFactoryMethodLinear:return pr;case this.InterpolantFactoryMethodSmooth:return qo;case this.InterpolantFactoryMethodBezier:return Nl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Js(this.settings)&&(_h(this.settings.inTangents,e),_h(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Js(this.settings)&&(xh(this.settings.inTangents,e),xh(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Ne("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(Ne("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){Ne("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Ne("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&ep(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){Ne("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===qo,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{const u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){const _=t[u+m];if(_!==t[d+m]||_!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Js(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}}function _h(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function xh(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=pr;class Is extends Pn{constructor(e,t,n){super(e,t,n)}}Is.prototype.ValueTypeName="bool";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=fr;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;class od extends Pn{constructor(e,t,n,i){super(e,t,n,i)}}od.prototype.ValueTypeName="color";class vr extends Pn{constructor(e,t,n,i){super(e,t,n,i)}}vr.prototype.ValueTypeName="number";class hm extends Ps{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let h=l+a;l!==h;l+=4)fi.slerpFlat(r,0,o,l-a,o,l,c);return r}}class yr extends Pn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new hm(this.times,this.values,this.getValueSize(),e)}}yr.prototype.ValueTypeName="quaternion";yr.prototype.InterpolantFactoryMethodSmooth=void 0;class Ns extends Pn{constructor(e,t,n){super(e,t,n)}}Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=fr;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;class So extends Pn{constructor(e,t,n,i){super(e,t,n,i)}}So.prototype.ValueTypeName="vector";class um{constructor(e="",t=-1,n=[],i=Vf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Yn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(fm(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Pn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const h=nm(c);c=gh(c,1,h),l=gh(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new vr(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],h=l.name.match(r);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function dm(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return vr;case"vector":case"vector2":case"vector3":case"vector4":return So;case"color":return od;case"quaternion":return yr;case"bool":case"boolean":return Is;case"string":return Ns}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function fm(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=dm(s.type);if(s.times===void 0){const n=[],i=[];im(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Js(s.settings)&&(t.settings={inTangents:wi(s.settings.inTangents,Float32Array),outTangents:wi(s.settings.outTangents,Float32Array)}),t}const ci={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(vh(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!vh(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function vh(s){try{const e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class pm{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){const f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const mm=new pm;class Ds{constructor(e){this.manager=e!==void 0?e:mm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Ds.DEFAULT_MATERIAL_NAME="__DEFAULT";const si={};class gm extends Error{constructor(e,t){super(e),this.response=t}}class ad extends Ds{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=ci.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(si[e]!==void 0){si[e].push({onLoad:t,onProgress:n,onError:i});return}si[e]=[],si[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Le("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=si[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0;let _=0;const g=new ReadableStream({start(p){v();function v(){u.read().then(({done:b,value:y})=>{if(b)p.close();else{_+=y.byteLength;const T=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:f});for(let E=0,x=h.length;E<x;E++){const w=h[E];w.onProgress&&w.onProgress(T)}p.enqueue(y),v()}},b=>{p.error(b)})}}});return new Response(g)}else throw new gm(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{ci.add(`file:${e}`,l);const h=si[e];delete si[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{const h=si[e];if(h===void 0)throw this.manager.itemError(e),l;delete si[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ls=new WeakMap;class _m extends Ds{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=ci.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=ls.get(o);u===void 0&&(u=[],ls.set(o,u)),u.push({onLoad:t,onError:i})}return o}const a=gr("img");function c(){h(),t&&t(this);const u=ls.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}ls.delete(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),ci.remove(`image:${e}`);const d=ls.get(this)||[];for(let f=0;f<d.length;f++){const m=d[f];m.onError&&m.onError(u)}ls.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ci.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class xm extends Ds{constructor(e){super(e)}load(e,t,n,i){const r=new Rt,o=new _m(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Do extends ft{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class cd extends Do{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const _a=new He,yh=new D,Mh=new D;class jc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xr,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;yh.setFromMatrixPosition(e.matrixWorld),t.position.copy(yh),Mh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){_a.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(_a,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,c=i?i.x/r.x:0,l=i?i.y/r.y:0;e.coordinateSystem===mr||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(_a)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Zr=new D,Jr=new fi,Nn=new D;class ld extends ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Zr,Jr,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zr,Jr,Nn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Zr,Jr,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zr,Jr,Nn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const yi=new D,Sh=new ke,bh=new ke;class Jt extends ld{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(sr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Es*2*Math.atan(Math.tan(sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yi.x,yi.y).multiplyScalar(-e/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-e/yi.z)}getViewSize(e,t){return this.getViewBounds(e,Sh,bh),t.subVectors(bh,Sh)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(sr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class vm extends jc{constructor(){super(new Jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Es*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class ym extends Do{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new vm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Mm extends jc{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0}}class hd extends Do{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Mm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class el extends ld{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Sm extends jc{constructor(){super(new el(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class tl extends Do{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.shadow=new Sm}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class or{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class bm extends Mt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const xa=new WeakMap;class wm extends Ds{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Le("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Le("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=ci.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{xa.has(o)===!0?(i&&i(xa.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}const a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ci.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),xa.set(c,l),ci.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ci.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const hs=-90,us=1;class Mc extends ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Jt(hs,us,e,t);i.layers=this.layers,this.add(i);const r=new Jt(hs,us,e,t);r.layers=this.layers,this.add(r);const o=new Jt(hs,us,e,t);o.layers=this.layers,this.add(o);const a=new Jt(hs,us,e,t);a.layers=this.layers,this.add(a);const c=new Jt(hs,us,e,t);c.layers=this.layers,this.add(c);const l=new Jt(hs,us,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===En)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Tm extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const nl="\\[\\]\\.:\\/",Em=new RegExp("["+nl+"]","g"),il="[^"+nl+"]",Am="[^"+nl.replace("\\.","")+"]",Rm=/((?:WC+[\/:])*)/.source.replace("WC",il),Cm=/(WCOD+)?/.source.replace("WCOD",Am),Lm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",il),Pm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",il),Im=new RegExp("^"+Rm+Cm+Lm+Pm+"$"),Nm=["material","materials","bones","map"];class Dm{constructor(e,t,n){const i=n||st.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class st{constructor(e,t,n){this.path=t,this.parsedPath=n||st.parseTrackName(t),this.node=st.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new st.Composite(e,t,n):new st(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Em,"")}static parseTrackName(e){const t=Im.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);Nm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=st.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[i];if(o===void 0){const l=t.nodeName;Ne("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}st.Composite=Dm;st.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};st.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};st.prototype.GetterByBindingType=[st.prototype._getValue_direct,st.prototype._getValue_array,st.prototype._getValue_arrayElement,st.prototype._getValue_toArray];st.prototype.SetterByBindingTypeAndVersioning=[[st.prototype._setValue_direct,st.prototype._setValue_direct_setNeedsUpdate,st.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[st.prototype._setValue_array,st.prototype._setValue_array_setNeedsUpdate,st.prototype._setValue_array_setMatrixWorldNeedsUpdate],[st.prototype._setValue_arrayElement,st.prototype._setValue_arrayElement_setNeedsUpdate,st.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[st.prototype._setValue_fromArray,st.prototype._setValue_fromArray_setNeedsUpdate,st.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function wh(s,e,t,n){const i=Um(n);switch(t){case Ou:return s*e;case Oc:return s*e/i.components*i.byteLength;case kc:return s*e/i.components*i.byteLength;case Wi:return s*e*2/i.components*i.byteLength;case Bc:return s*e*2/i.components*i.byteLength;case ku:return s*e*3/i.components*i.byteLength;case Tn:return s*e*4/i.components*i.byteLength;case zc:return s*e*4/i.components*i.byteLength;case ro:case oo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ao:case co:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ga:case Wa:return Math.max(s,16)*Math.max(e,8)/4;case Ha:case Va:return Math.max(s,8)*Math.max(e,8)/2;case Xa:case qa:case Ka:case Ya:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case $a:case go:case Za:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ja:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Qa:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ja:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case ec:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case tc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case nc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ic:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case sc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case rc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case oc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case ac:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case cc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case lc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case hc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case uc:case dc:case fc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case pc:case mc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case _o:case gc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Um(s){switch(s){case rn:case Nu:return{byteLength:1,components:1};case dr:case Du:case $n:return{byteLength:2,components:1};case Uc:case Fc:return{byteLength:2,components:4};case qn:case Dc:case mn:return{byteLength:4,components:1};case Uu:case Fu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Nc}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Nc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ud(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Fm(s){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const _=u[f];s.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Om=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,km=`#ifdef USE_ALPHAHASH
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
#endif`,Bm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vm=`#ifdef USE_AOMAP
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
#endif`,Wm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xm=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,qm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Km=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ym=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zm=`#ifdef USE_IRIDESCENCE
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
#endif`,Jm=`#ifdef USE_BUMPMAP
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
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,o0=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,a0=`vec3 transformedNormal = objectNormal;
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
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,h0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,d0="gl_FragColor = linearToOutputTexel( gl_FragColor );",f0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,p0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,m0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,_0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,x0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,v0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,M0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,S0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,b0=`#ifdef USE_GRADIENTMAP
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
}`,w0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,T0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A0=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,R0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,C0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,P0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,D0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,U0=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,F0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,O0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,B0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,V0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,W0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,X0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,q0=`#if defined( USE_POINTS_UV )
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
#endif`,$0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,K0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Y0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Z0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,J0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q0=`#ifdef USE_MORPHTARGETS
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
#endif`,j0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,tg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rg=`#ifdef USE_NORMALMAP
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
#endif`,og=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ag=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ug=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,dg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_g=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,vg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,yg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Mg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Sg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bg=`#ifdef USE_SKINNING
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
#endif`,wg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tg=`#ifdef USE_SKINNING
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
#endif`,Eg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lg=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Pg=`#ifdef USE_TRANSMISSION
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Ug=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Og=`uniform sampler2D t2D;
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
}`,kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`#include <common>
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
}`,Vg=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Wg=`#define DISTANCE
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
}`,Xg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`uniform float scale;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,Zg=`#include <common>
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
}`,Jg=`uniform vec3 diffuse;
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
}`,Qg=`#define LAMBERT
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
}`,jg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,e_=`#define MATCAP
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
}`,t_=`#define MATCAP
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
}`,n_=`#define NORMAL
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
}`,i_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,s_=`#define PHONG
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
}`,r_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,o_=`#define STANDARD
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
}`,a_=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,c_=`#define TOON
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
}`,l_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,h_=`uniform float size;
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
}`,u_=`uniform vec3 diffuse;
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
}`,d_=`#include <common>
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
}`,f_=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,p_=`uniform float rotation;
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
}`,m_=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:Om,alphahash_pars_fragment:km,alphamap_fragment:Bm,alphamap_pars_fragment:zm,alphatest_fragment:Hm,alphatest_pars_fragment:Gm,aomap_fragment:Vm,aomap_pars_fragment:Wm,batching_pars_vertex:Xm,batching_vertex:qm,begin_vertex:$m,beginnormal_vertex:Km,bsdfs:Ym,iridescence_fragment:Zm,bumpmap_pars_fragment:Jm,clipping_planes_fragment:Qm,clipping_planes_pars_fragment:jm,clipping_planes_pars_vertex:e0,clipping_planes_vertex:t0,color_fragment:n0,color_pars_fragment:i0,color_pars_vertex:s0,color_vertex:r0,common:o0,defaultnormal_vertex:a0,displacementmap_pars_vertex:c0,displacementmap_vertex:l0,emissivemap_fragment:h0,emissivemap_pars_fragment:u0,colorspace_fragment:d0,colorspace_pars_fragment:f0,envmap_fragment:p0,envmap_common_pars_fragment:m0,envmap_pars_fragment:g0,envmap_pars_vertex:_0,envmap_physical_pars_fragment:R0,envmap_vertex:x0,fog_vertex:v0,fog_pars_vertex:y0,fog_fragment:M0,fog_pars_fragment:S0,gradientmap_pars_fragment:b0,lightmap_pars_fragment:w0,lights_lambert_fragment:T0,lights_lambert_pars_fragment:E0,lights_pars_begin:A0,lights_toon_fragment:C0,lights_toon_pars_fragment:L0,lights_phong_fragment:P0,lights_phong_pars_fragment:I0,lights_physical_fragment:N0,lights_physical_pars_fragment:D0,lights_fragment_begin:U0,lights_fragment_maps:F0,lights_fragment_end:O0,lightprobes_pars_fragment:k0,logdepthbuf_fragment:B0,logdepthbuf_pars_fragment:z0,logdepthbuf_pars_vertex:H0,logdepthbuf_vertex:G0,map_fragment:V0,map_pars_fragment:W0,map_particle_fragment:X0,map_particle_pars_fragment:q0,metalnessmap_fragment:$0,metalnessmap_pars_fragment:K0,morphinstance_vertex:Y0,morphcolor_vertex:Z0,morphnormal_vertex:J0,morphtarget_pars_vertex:Q0,morphtarget_vertex:j0,normal_fragment_begin:eg,normal_fragment_maps:tg,normal_pars_fragment:ng,normal_pars_vertex:ig,normal_vertex:sg,normalmap_pars_fragment:rg,clearcoat_normal_fragment_begin:og,clearcoat_normal_fragment_maps:ag,clearcoat_pars_fragment:cg,iridescence_pars_fragment:lg,opaque_fragment:hg,packing:ug,premultiplied_alpha_fragment:dg,project_vertex:fg,dithering_fragment:pg,dithering_pars_fragment:mg,roughnessmap_fragment:gg,roughnessmap_pars_fragment:_g,shadowmap_pars_fragment:xg,shadowmap_pars_vertex:vg,shadowmap_vertex:yg,shadowmask_pars_fragment:Mg,skinbase_vertex:Sg,skinning_pars_vertex:bg,skinning_vertex:wg,skinnormal_vertex:Tg,specularmap_fragment:Eg,specularmap_pars_fragment:Ag,tonemapping_fragment:Rg,tonemapping_pars_fragment:Cg,transmission_fragment:Lg,transmission_pars_fragment:Pg,uv_pars_fragment:Ig,uv_pars_vertex:Ng,uv_vertex:Dg,worldpos_vertex:Ug,background_vert:Fg,background_frag:Og,backgroundCube_vert:kg,backgroundCube_frag:Bg,cube_vert:zg,cube_frag:Hg,depth_vert:Gg,depth_frag:Vg,distance_vert:Wg,distance_frag:Xg,equirect_vert:qg,equirect_frag:$g,linedashed_vert:Kg,linedashed_frag:Yg,meshbasic_vert:Zg,meshbasic_frag:Jg,meshlambert_vert:Qg,meshlambert_frag:jg,meshmatcap_vert:e_,meshmatcap_frag:t_,meshnormal_vert:n_,meshnormal_frag:i_,meshphong_vert:s_,meshphong_frag:r_,meshphysical_vert:o_,meshphysical_frag:a_,meshtoon_vert:c_,meshtoon_frag:l_,points_vert:h_,points_frag:u_,shadow_vert:d_,shadow_frag:f_,sprite_vert:p_,sprite_frag:m_},xe={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},Fn={basic:{uniforms:Yt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Yt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Me(0)},envMapIntensity:{value:1}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Yt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Yt([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Yt([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Me(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Yt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Yt([xe.points,xe.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Yt([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Yt([xe.common,xe.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Yt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Yt([xe.sprite,xe.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distance:{uniforms:Yt([xe.common,xe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distance_vert,fragmentShader:We.distance_frag},shadow:{uniforms:Yt([xe.lights,xe.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Fn.physical={uniforms:Yt([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};const Qr={r:0,b:0,g:0},g_=new He,dd=new Fe;dd.set(-1,0,0,0,1,0,0,0,1);function __(s,e,t,n,i,r){const o=new Me(0);let a=i===!0?0:1,c,l,h=null,u=0,d=null;function f(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){const y=v.backgroundBlurriness>0;b=e.get(b,y)}return b}function m(v){let b=!1;const y=f(v);y===null?g(o,a):y&&y.isColor&&(g(y,1),b=!0);const T=s.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(v,b){const y=f(b);y&&y.isCubeTexture?(l===void 0&&(l=new Ge(new Ki(1,1,1),new Kn({name:"BackgroundCubeMaterial",uniforms:Rs(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(g_.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(dd),l.material.toneMapped=$e.getTransfer(y.colorSpace)!==it,(h!==y||u!==y.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ge(new Zi(2,2),new Kn({name:"BackgroundMaterial",uniforms:Rs(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=$e.getTransfer(y.colorSpace)!==it,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function g(v,b){v.getRGB(Qr,sd(s)),t.buffers.color.setClear(Qr.r,Qr.g,Qr.b,b,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,b=1){o.set(v),a=b,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,g(o,a)},render:m,addToRenderList:_,dispose:p}}function x_(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(N,F,q,P,V){let Z=!1;const G=u(N,P,q,F);r!==G&&(r=G,l(r.object)),Z=f(N,P,q,V),Z&&m(N,P,q,V),V!==null&&e.update(V,s.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,y(N,F,q,P),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return s.createVertexArray()}function l(N){return s.bindVertexArray(N)}function h(N){return s.deleteVertexArray(N)}function u(N,F,q,P){const V=P.wireframe===!0;let Z=n[F.id];Z===void 0&&(Z={},n[F.id]=Z);const G=N.isInstancedMesh===!0?N.id:0;let ie=Z[G];ie===void 0&&(ie={},Z[G]=ie);let $=ie[q.id];$===void 0&&($={},ie[q.id]=$);let ee=$[V];return ee===void 0&&(ee=d(c()),$[V]=ee),ee}function d(N){const F=[],q=[],P=[];for(let V=0;V<t;V++)F[V]=0,q[V]=0,P[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:q,attributeDivisors:P,object:N,attributes:{},index:null}}function f(N,F,q,P){const V=r.attributes,Z=F.attributes;let G=0;const ie=q.getAttributes();for(const $ in ie)if(ie[$].location>=0){const ne=V[$];let be=Z[$];if(be===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(be=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(be=N.instanceColor)),ne===void 0||ne.attribute!==be||be&&ne.data!==be.data)return!0;G++}return r.attributesNum!==G||r.index!==P}function m(N,F,q,P){const V={},Z=F.attributes;let G=0;const ie=q.getAttributes();for(const $ in ie)if(ie[$].location>=0){let ne=Z[$];ne===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(ne=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(ne=N.instanceColor));const be={};be.attribute=ne,ne&&ne.data&&(be.data=ne.data),V[$]=be,G++}r.attributes=V,r.attributesNum=G,r.index=P}function _(){const N=r.newAttributes;for(let F=0,q=N.length;F<q;F++)N[F]=0}function g(N){p(N,0)}function p(N,F){const q=r.newAttributes,P=r.enabledAttributes,V=r.attributeDivisors;q[N]=1,P[N]===0&&(s.enableVertexAttribArray(N),P[N]=1),V[N]!==F&&(s.vertexAttribDivisor(N,F),V[N]=F)}function v(){const N=r.newAttributes,F=r.enabledAttributes;for(let q=0,P=F.length;q<P;q++)F[q]!==N[q]&&(s.disableVertexAttribArray(q),F[q]=0)}function b(N,F,q,P,V,Z,G){G===!0?s.vertexAttribIPointer(N,F,q,V,Z):s.vertexAttribPointer(N,F,q,P,V,Z)}function y(N,F,q,P){_();const V=P.attributes,Z=q.getAttributes(),G=F.defaultAttributeValues;for(const ie in Z){const $=Z[ie];if($.location>=0){let ee=V[ie];if(ee===void 0&&(ie==="instanceMatrix"&&N.instanceMatrix&&(ee=N.instanceMatrix),ie==="instanceColor"&&N.instanceColor&&(ee=N.instanceColor)),ee!==void 0){const ne=ee.normalized,be=ee.itemSize,W=e.get(ee);if(W===void 0)continue;const z=W.buffer,te=W.type,ce=W.bytesPerElement,ve=te===s.INT||te===s.UNSIGNED_INT||ee.gpuType===Dc;if(ee.isInterleavedBufferAttribute){const oe=ee.data,Re=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,Xe=ee.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let Ee=0;Ee<$.locationSize;Ee++)p($.location+Ee,oe.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Ee=0;Ee<$.locationSize;Ee++)g($.location+Ee);s.bindBuffer(s.ARRAY_BUFFER,z);for(let Ee=0;Ee<$.locationSize;Ee++)b($.location+Ee,be/$.locationSize,te,ne,Re*ce,(Xe+be/$.locationSize*Ee)*ce,ve)}else{if(ee.isInstancedBufferAttribute){for(let oe=0;oe<$.locationSize;oe++)p($.location+oe,ee.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let oe=0;oe<$.locationSize;oe++)g($.location+oe);s.bindBuffer(s.ARRAY_BUFFER,z);for(let oe=0;oe<$.locationSize;oe++)b($.location+oe,be/$.locationSize,te,ne,be*ce,be/$.locationSize*oe*ce,ve)}}else if(G!==void 0){const ne=G[ie];if(ne!==void 0)switch(ne.length){case 2:s.vertexAttrib2fv($.location,ne);break;case 3:s.vertexAttrib3fv($.location,ne);break;case 4:s.vertexAttrib4fv($.location,ne);break;default:s.vertexAttrib1fv($.location,ne)}}}}v()}function T(){I();for(const N in n){const F=n[N];for(const q in F){const P=F[q];for(const V in P){const Z=P[V];for(const G in Z)h(Z[G].object),delete Z[G];delete P[V]}}delete n[N]}}function E(N){if(n[N.id]===void 0)return;const F=n[N.id];for(const q in F){const P=F[q];for(const V in P){const Z=P[V];for(const G in Z)h(Z[G].object),delete Z[G];delete P[V]}}delete n[N.id]}function x(N){for(const F in n){const q=n[F];for(const P in q){const V=q[P];if(V[N.id]===void 0)continue;const Z=V[N.id];for(const G in Z)h(Z[G].object),delete Z[G];delete V[N.id]}}}function w(N){for(const F in n){const q=n[F],P=N.isInstancedMesh===!0?N.id:0,V=q[P];if(V!==void 0){for(const Z in V){const G=V[Z];for(const ie in G)h(G[ie].object),delete G[ie];delete V[Z]}delete q[P],Object.keys(q).length===0&&delete n[F]}}}function I(){C(),o=!0,r!==i&&(r=i,l(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function v_(s,e,t){let n;function i(c){n=c}function r(c,l){s.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,h){h!==0&&(s.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];t.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function y_(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==Tn&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){const w=x===$n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==rn&&x!==mn&&!w&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(Le("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,maxSamples:T,samples:E}}function M_(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new bi,a=new Fe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):l();else{const v=r?0:n,b=v*4;let y=p.clippingState||null;c.value=y,y=h(m,d,b,f);for(let T=0;T!==b;++T)y[T]=t[T];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=c.value,m!==!0||g===null){const p=f+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,y=f;b!==_;++b,y+=4)o.copy(u[b]).applyMatrix4(v,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}class sl extends Vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new td(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ki(5,5,5),r=new Kn({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:xs});r.uniforms.tEquirect.value=t;const o=new Ge(i,r),a=t.minFilter;return t.minFilter===Hn&&(t.minFilter=zt),new Mc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}const Th=256,S_=3,b_=20,fd=256,pd=16,w_=3,T_=new D,E_=new Me;class bo{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Mc(1,10,null),this._boxMesh=new Ge(new Ki(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){const{size:o=256,position:a=T_}=r,c=this._renderer;this._setSize(o);const l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(E_));const g=new Mc(n,i,h);return g.position.copy(a),g.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=m,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ah(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Th,Xu(e))}_fromTexture(e,t){e.mapping===bs||e.mapping===ur?this._setSize(e.image.length===0?Th:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Eh(e,!1,!1),n=Math.log2(e)-S_;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Eh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===bs||e.mapping===ur?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ah()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=A_(),this._integrationMaterial=R_());const t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/pd);for(let o=0;o<=n;o++){const a=bo.lodToRoughness(o,n);if(o>n-w_)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const c=a>0?Math.log2(t)+.5*Math.log2(6/(fd*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=C_());const n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}}function Eh(s,e,t){return new sl(s,{minFilter:Hn,generateMipmaps:e,type:$n,colorSpace:an,depthBuffer:t})}function br(s,e,t){return new Kn({name:s,uniforms:e,vertexShader:We.cube_vert,fragmentShader:t,side:tn,blending:xs,depthTest:!1,depthWrite:!1})}function A_(){return br("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function R_(){return br("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function C_(){return br("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${b_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ah(){return br("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Rh(){return br("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function L_(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===Wo||f===Xo)if(e.has(d)){const m=e.get(d).texture;return a(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const _=new sl(m.height);return _.fromEquirectangularTexture(s,d),e.set(d,_),d.addEventListener("dispose",l),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,m=f===Wo||f===Xo,_=f===bs||f===ur;if(m||_){let g=t.get(d);const p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new bo(s)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{const v=d.image;return m&&v&&v.height>0||_&&v&&c(v)?(n===null&&(n=new bo(s)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function a(d,f){return f===Wo?d.mapping=bs:f===Xo&&(d.mapping=ur),d}function c(d){let f=0;const m=6;for(let _=0;_<m;_++)d[_]!==void 0&&f++;return f===m}function l(d){const f=d.target;f.removeEventListener("dispose",l);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function P_(s){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&vs("WebGLRenderer: "+n+" extension not supported."),i}}}function I_(s,e,t,n){const i={},r=new WeakMap,o=new FinalizationRegistry(m=>delete i[m]);function a(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(const g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete i[m.id],o.unregister(m);const _=r.get(m);_&&(e.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,_){return i[_.id]!==void 0||(_.addEventListener("dispose",a),i[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function h(m){const _=m.attributes;for(const g in _)e.update(_[g],s.ARRAY_BUFFER)}function u(m){const _=m.index,g=m.attributes.position;let p=0;if(g===void 0)return;const v=_!==null?_.array.length:g.array.length/3-1,b=g.count>=65535?Zu:Yu,y=new b(Math.ceil(v/3)*6,1),T=y.array;if(_!==null){const x=_.array;p=_.version;for(let w=0,I=0;w<v;w+=3){const C=x[w+0],N=x[w+1],F=x[w+2];T[I++]=C,T[I++]=N,T[I++]=N,T[I++]=F,T[I++]=F,T[I++]=C}}else{p=g.version;for(let x=0,w=0;x<v;x+=3){const I=x+0,C=x+1,N=x+2;T[w++]=I,T[w++]=C,T[w++]=C,T[w++]=N,T[w++]=N,T[w++]=I}}y.version=p;const E=r.get(m);E&&e.remove(E),r.set(m,y)}function d(m){const _=r.get(m);if(_){const g=m.index;g!==null&&_.version<g.version&&u(m)}else u(m);return r.get(m)}function f(){for(const m in i){const _=i[m].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function N_(s,e,t){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){s.drawElements(n,d,r,u*o),t.update(d,n,1)}function l(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*o,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let g=0;g<f;g++)_+=d[g];t.update(_,n,1)}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function D_(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:Ne("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function U_(s,e,t){const n=new WeakMap,i=new ot;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let C=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",C)};var f=C;d!==void 0&&d.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let y=0;m===!0&&(y=1),_===!0&&(y=2),g===!0&&(y=3);let T=a.attributes.position.count*y,E=1;T>e.maxTextureSize&&(E=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const x=new Float32Array(T*E*4*u),w=new qu(x,T,E,u);w.type=mn,w.needsUpdate=!0;const I=y*4;for(let N=0;N<u;N++){const F=p[N],q=v[N],P=b[N],V=T*E*4*N;for(let Z=0;Z<F.count;Z++){const G=Z*I;m===!0&&(i.fromBufferAttribute(F,Z),x[V+G+0]=i.x,x[V+G+1]=i.y,x[V+G+2]=i.z,x[V+G+3]=0),_===!0&&(i.fromBufferAttribute(q,Z),x[V+G+4]=i.x,x[V+G+5]=i.y,x[V+G+6]=i.z,x[V+G+7]=0),g===!0&&(i.fromBufferAttribute(P,Z),x[V+G+8]=i.x,x[V+G+9]=i.y,x[V+G+10]=i.z,x[V+G+11]=P.itemSize===4?i.w:1)}}d={count:u,texture:w,size:new ke(T,E)},n.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const _=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(s,"morphTargetBaseInfluence",_),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function F_(s,e,t,n,i){let r=new WeakMap;function o(l){const h=i.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}const O_={[Tu]:"LINEAR_TONE_MAPPING",[Eu]:"REINHARD_TONE_MAPPING",[Au]:"CINEON_TONE_MAPPING",[Ru]:"ACES_FILMIC_TONE_MAPPING",[Lu]:"AGX_TONE_MAPPING",[Co]:"NEUTRAL_TONE_MAPPING",[Cu]:"CUSTOM_TONE_MAPPING"};function k_(s,e,t,n,i,r){const o=new Vn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,c=null,l=null;const h=new Mt;h.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new rt([0,2,0,0,2,0],2));const u=new jp({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Ge(h,u),f=new el(-1,1,1,-1,0,1);let m=null,_=null,g=!1,p,v=null,b=[],y=!1;this.setSize=function(T,E){o.setSize(T,E),a!==null&&a.setSize(T,E),c!==null&&c.setSize(T,E);for(let x=0;x<b.length;x++){const w=b[x];w.setSize&&w.setSize(T,E)}},this.setEffects=function(T){b=T,y=b.length>0&&b[0].isRenderPass===!0;const E=o.width,x=o.height;b.length>0&&a===null&&(a=new Vn(E,x,{type:$n,depthBuffer:!1,stencilBuffer:!1}),c=new Vn(E,x,{type:$n,depthBuffer:!1,stencilBuffer:!1}));const w=i===!0&&b.some(I=>I.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&l===null&&(l=new As(E,x),r===!0&&(l.format=Ti,l.type=Ts)),o.dispose(),o.depthTexture=w?l:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let I=0;I<b.length;I++){const C=b[I];C.setSize&&C.setSize(E,x),w&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(T,E){if(g||T.toneMapping===li&&b.length===0)return!1;if(v=E,E!==null){const x=E.width,w=E.height;(o.width!==x||o.height!==w)&&this.setSize(x,w)}return y===!1&&T.setRenderTarget(o),p=T.toneMapping,T.toneMapping=li,!0},this.hasRenderPass=function(){return y},this.end=function(T,E){T.toneMapping=p,g=!0;let x=o,w=a;for(let I=0;I<b.length;I++){const C=b[I];C.enabled!==!1&&(C.render(T,w,x,E),C.needsSwap!==!1&&(x=w,w=w===a?c:a))}if(m!==T.outputColorSpace||_!==T.toneMapping){m=T.outputColorSpace,_=T.toneMapping,u.defines={},$e.getTransfer(m)===it&&(u.defines.SRGB_TRANSFER="");const I=O_[_];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(v),T.render(d,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}const md=new Rt,gd=new As(1,1),_d=new nd(1),xd=new qu,vd=new wp,yd=new td,Ch=[],Lh=[],Ph=new Float32Array(16),Ih=new Float32Array(9),Nh=new Float32Array(4);function Us(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Ch[i];if(r===void 0&&(r=new Float32Array(i),Ch[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Ct(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Lt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Uo(s,e){let t=Lh[e];t===void 0&&(t=new Int32Array(e),Lh[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function B_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function z_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2fv(this.addr,e),Lt(t,e)}}function H_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;s.uniform3fv(this.addr,e),Lt(t,e)}}function G_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4fv(this.addr,e),Lt(t,e)}}function V_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Ct(t,n))return;Nh.set(n),s.uniformMatrix2fv(this.addr,!1,Nh),Lt(t,n)}}function W_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Ct(t,n))return;Ih.set(n),s.uniformMatrix3fv(this.addr,!1,Ih),Lt(t,n)}}function X_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Ct(t,n))return;Ph.set(n),s.uniformMatrix4fv(this.addr,!1,Ph),Lt(t,n)}}function q_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function $_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2iv(this.addr,e),Lt(t,e)}}function K_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;s.uniform3iv(this.addr,e),Lt(t,e)}}function Y_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4iv(this.addr,e),Lt(t,e)}}function Z_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function J_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2uiv(this.addr,e),Lt(t,e)}}function Q_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;s.uniform3uiv(this.addr,e),Lt(t,e)}}function j_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4uiv(this.addr,e),Lt(t,e)}}function Fo(s){return s.version===0&&(s.compareFunction=Gu,s.needsUpdate=!0),s}function ex(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Fo(gd):r=md,t.setTexture2D(e||r,i)}function tx(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||vd,i)}function nx(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Fo(_d):r=yd,t.setTextureCube(e||r,i)}function ix(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||xd,i)}function sx(s){switch(s){case 5126:return B_;case 35664:return z_;case 35665:return H_;case 35666:return G_;case 35674:return V_;case 35675:return W_;case 35676:return X_;case 5124:case 35670:return q_;case 35667:case 35671:return $_;case 35668:case 35672:return K_;case 35669:case 35673:return Y_;case 5125:return Z_;case 36294:return J_;case 36295:return Q_;case 36296:return j_;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}function rx(s,e){s.uniform1fv(this.addr,e)}function ox(s,e){const t=Us(e,this.size,2);s.uniform2fv(this.addr,t)}function ax(s,e){const t=Us(e,this.size,3);s.uniform3fv(this.addr,t)}function cx(s,e){const t=Us(e,this.size,4);s.uniform4fv(this.addr,t)}function lx(s,e){const t=Us(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function hx(s,e){const t=Us(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function ux(s,e){const t=Us(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function dx(s,e){s.uniform1iv(this.addr,e)}function fx(s,e){s.uniform2iv(this.addr,e)}function px(s,e){s.uniform3iv(this.addr,e)}function mx(s,e){s.uniform4iv(this.addr,e)}function gx(s,e){s.uniform1uiv(this.addr,e)}function _x(s,e){s.uniform2uiv(this.addr,e)}function xx(s,e){s.uniform3uiv(this.addr,e)}function vx(s,e){s.uniform4uiv(this.addr,e)}function yx(s,e,t){const n=this.cache,i=e.length,r=Uo(t,i);Ct(n,r)||(s.uniform1iv(this.addr,r),Lt(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Fo(gd):o=md;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function Mx(s,e,t){const n=this.cache,i=e.length,r=Uo(t,i);Ct(n,r)||(s.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||vd,r[o])}function Sx(s,e,t){const n=this.cache,i=e.length,r=Uo(t,i);Ct(n,r)||(s.uniform1iv(this.addr,r),Lt(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Fo(_d):o=yd;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function bx(s,e,t){const n=this.cache,i=e.length,r=Uo(t,i);Ct(n,r)||(s.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||xd,r[o])}function wx(s){switch(s){case 5126:return rx;case 35664:return ox;case 35665:return ax;case 35666:return cx;case 35674:return lx;case 35675:return hx;case 35676:return ux;case 5124:case 35670:return dx;case 35667:case 35671:return fx;case 35668:case 35672:return px;case 35669:case 35673:return mx;case 5125:return gx;case 36294:return _x;case 36295:return xx;case 36296:return vx;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return Mx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return bx}}class Tx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=sx(t.type)}}class Ex{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wx(t.type)}}class Ax{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const va=/(\w+)(\])?(\[|\.)?/g;function Dh(s,e){s.seq.push(e),s.map[e.id]=e}function Rx(s,e,t){const n=s.name,i=n.length;for(va.lastIndex=0;;){const r=va.exec(n),o=va.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Dh(t,l===void 0?new Tx(a,s,e):new Ex(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Ax(a),Dh(t,u)),t=u}}}class lo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);Rx(a,c,this)}const i=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Uh(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const Cx=37297;let Lx=0;function Px(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Fh=new Fe;function Ix(s){$e._getMatrix(Fh,$e.workingColorSpace,s);const e=`mat3( ${Fh.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(s)){case xo:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Oh(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Px(s.getShaderSource(e),a)}else return r}function Nx(s,e){const t=Ix(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Dx={[Tu]:"Linear",[Eu]:"Reinhard",[Au]:"Cineon",[Ru]:"ACESFilmic",[Lu]:"AgX",[Co]:"Neutral",[Cu]:"Custom"};function Ux(s,e){const t=Dx[e];return t===void 0?(Le("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const jr=new D;function Fx(){$e.getLuminanceCoefficients(jr);const s=jr.x.toFixed(4),e=jr.y.toFixed(4),t=jr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ox(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qs).join(`
`)}function kx(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Bx(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Qs(s){return s!==""}function kh(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Bh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const zx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sc(s){return s.replace(zx,Hx)}function Hx(s,e){const t=We[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Sc(t)}const Gx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zh(s){return s.replace(Gx,Vx)}function Vx(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Hh(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}const Wx={[nr]:"SHADOWMAP_TYPE_PCF",[Ys]:"SHADOWMAP_TYPE_VSM"};function Xx(s){return Wx[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const qx={[ur]:"ENVMAP_MODE_REFRACTION"};function $x(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":qx[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Kx={[wu]:"ENVMAP_BLENDING_MULTIPLY",[zf]:"ENVMAP_BLENDING_MIX",[Hf]:"ENVMAP_BLENDING_ADD"};function Yx(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Kx[s.combine]||"ENVMAP_BLENDING_NONE"}function Zx(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=Xx(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=$x(t),u=Yx(t),d=Ox(t),f=kx(r),m=i.createProgram();let _,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Qs).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Qs).join(`
`),g.length>0&&(g+=`
`)):(_=[Hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qs).join(`
`),g=[Hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==li?"#define TONE_MAPPING":"",t.toneMapping!==li?We.tonemapping_pars_fragment:"",t.toneMapping!==li?Ux("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,Nx("linearToOutputTexel",t.outputColorSpace),Fx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qs).join(`
`)),o=Sc(o),o=kh(o,t),o=Bh(o,t),a=Sc(a),a=kh(a,t),a=Bh(a,t),o=zh(o),a=zh(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===Ol?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ol?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const v=p+_+o,b=p+g+a,y=Uh(i,i.VERTEX_SHADER,v),T=Uh(i,i.FRAGMENT_SHADER,b);i.attachShader(m,y),i.attachShader(m,T),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function E(C){if(s.debug.checkShaderErrors){const N=i.getProgramInfoLog(m)||"",F=i.getShaderInfoLog(y)||"",q=i.getShaderInfoLog(T)||"",P=N.trim(),V=F.trim(),Z=q.trim();let G=!0,ie=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,y,T);else{const $=Oh(i,y,"vertex"),ee=Oh(i,T,"fragment");Ne("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+$+`
`+ee)}else P!==""?Le("WebGLProgram: Program Info Log:",P):(V===""||Z==="")&&(ie=!1);ie&&(C.diagnostics={runnable:G,programLog:P,vertexShader:{log:V,prefix:_},fragmentShader:{log:Z,prefix:g}})}i.deleteShader(y),i.deleteShader(T),x=new lo(i,m),w=Bx(i,m)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(m,Cx)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lx++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=T,this}let Jx=0;class Qx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new jx(e),t.set(e,n)),n}}class jx{constructor(e){this.id=Jx++,this.code=e,this.usedTimes=0}}function ev(s){return s===Wi||s===go||s===_o}function tv(s,e,t,n,i,r){const o=new $u,a=new Qx,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,w,I,C,N,F){const q=C.fog,P=N.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=e.get(x.envMap||V,Z),ie=d[x.type];let $=n.precision;x.precision!==null&&($=n.getMaxPrecision(x.precision),$!==x.precision&&Le("WebGLProgram.getParameters:",x.precision,"not supported, using",$,"instead."));const ee=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ne=ee!==void 0?ee.length:0;let be=0;P.morphAttributes.position!==void 0&&(be=1),P.morphAttributes.normal!==void 0&&(be=2),P.morphAttributes.color!==void 0&&(be=3);let W,z,te,ce;if(ie){const _e=Fn[ie];W=_e.vertexShader,z=_e.fragmentShader}else{W=x.vertexShader,z=x.fragmentShader;const _e=a.getVertexShaderStage(x),nt=a.getFragmentShaderStage(x);a.update(x,_e,nt),te=_e.id,ce=nt.id}const ve=s.getRenderTarget(),oe=s.state.buffers.depth.getReversed(),Re=N.isInstancedMesh===!0,Xe=N.isBatchedMesh===!0,Ee=!!x.map,je=!!x.matcap,at=!!G,Ye=at&&G.isPMREMTexture===!0,Ot=!!x.aoMap,wt=!!x.lightMap,Qt=!!x.bumpMap&&x.wireframe===!1,pt=!!x.normalMap,In=!!x.displacementMap,Pt=!!x.emissiveMap,cn=!!x.metalnessMap,ln=!!x.roughnessMap,hn=x.anisotropy>0,U=x.clearcoat>0,un=x.diffuseRoughness>0,ut=x.dispersion>0,dt=x.retroreflectivity>0,ge=x.iridescence>0,Tt=x.sheen>0,Ie=x.transmission>0,De=hn&&!!x.anisotropyMap,A=U&&!!x.clearcoatMap,M=U&&!!x.clearcoatNormalMap,k=U&&!!x.clearcoatRoughnessMap,se=un&&!!x.diffuseRoughnessMap,j=ge&&!!x.iridescenceMap,le=ge&&!!x.iridescenceThicknessMap,pe=Tt&&!!x.sheenColorMap,Y=Tt&&!!x.sheenRoughnessMap,J=!!x.specularMap,ue=!!x.specularColorMap,R=!!x.specularIntensityMap,Q=Ie&&!!x.transmissionMap,K=Ie&&!!x.thicknessMap,de=!!x.gradientMap,ae=!!x.alphaMap,he=x.alphaTest>0,Ce=!!x.alphaHash,Ve=!!x.extensions;let re=li;x.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(re=s.toneMapping);const Pe=Ye?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Be={shaderID:ie,shaderType:x.type,shaderName:x.name,vertexShader:W,fragmentShader:z,defines:x.defines,customVertexShaderID:te,customFragmentShaderID:ce,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:$,batching:Xe,batchingColor:Xe&&N._colorsTexture!==null,instancing:Re,instancingColor:Re&&N.instanceColor!==null,instancingMorph:Re&&N.morphTexture!==null,outputColorSpace:ve===null?s.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ee,matcap:je,envMap:at,envMapMode:at&&G.mapping,envMapPMREM:Ye,envMapMaxLod:Ye?Pe.length-1:null,envMapSize:Ye?Pe[0].width:null,aoMap:Ot,lightMap:wt,bumpMap:Qt,normalMap:pt,displacementMap:In,emissiveMap:Pt,normalMapObjectSpace:pt&&x.normalMapType===qf,normalMapTangentSpace:pt&&x.normalMapType===xc,packedNormalMap:pt&&x.normalMapType===xc&&ev(x.normalMap.format),metalnessMap:cn,roughnessMap:ln,anisotropy:hn,anisotropyMap:De,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:k,diffuseRoughness:un,diffuseRoughnessMap:se,dispersion:ut,retroreflection:dt,iridescence:ge,iridescenceMap:j,iridescenceThicknessMap:le,sheen:Tt,sheenColorMap:pe,sheenRoughnessMap:Y,specularMap:J,specularColorMap:ue,specularIntensityMap:R,transmission:Ie,transmissionMap:Q,thicknessMap:K,gradientMap:de,opaque:x.transparent===!1&&x.blending===ir&&x.alphaToCoverage===!1,alphaMap:ae,alphaTest:he,alphaHash:Ce,combine:x.combine,mapUv:Ee&&f(x.map.channel),aoMapUv:Ot&&f(x.aoMap.channel),lightMapUv:wt&&f(x.lightMap.channel),bumpMapUv:Qt&&f(x.bumpMap.channel),normalMapUv:pt&&f(x.normalMap.channel),displacementMapUv:In&&f(x.displacementMap.channel),emissiveMapUv:Pt&&f(x.emissiveMap.channel),metalnessMapUv:cn&&f(x.metalnessMap.channel),roughnessMapUv:ln&&f(x.roughnessMap.channel),anisotropyMapUv:De&&f(x.anisotropyMap.channel),clearcoatMapUv:A&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:le&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(x.sheenRoughnessMap.channel),specularMapUv:J&&f(x.specularMap.channel),specularColorMapUv:ue&&f(x.specularColorMap.channel),specularIntensityMapUv:R&&f(x.specularIntensityMap.channel),transmissionMapUv:Q&&f(x.transmissionMap.channel),thicknessMapUv:K&&f(x.thicknessMap.channel),alphaMapUv:ae&&f(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(pt||hn),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!P.attributes.uv&&(Ee||ae),fog:!!q,useFog:x.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&pt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:oe,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:be,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:F.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:re,decodeVideoTexture:Ee&&x.map.isVideoTexture===!0&&$e.getTransfer(x.map.colorSpace)===it,decodeVideoTextureEmissive:Pt&&x.emissiveMap.isVideoTexture===!0&&$e.getTransfer(x.emissiveMap.colorSpace)===it,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===pn,flipSided:x.side===tn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ve&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&x.extensions.multiDraw===!0||Xe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Be.vertexUv1s=c.has(1),Be.vertexUv2s=c.has(2),Be.vertexUv3s=c.has(3),c.clear(),Be}function _(x){const w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(const I in x.defines)w.push(I),w.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(g(w,x),p(w,x),w.push(s.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function g(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function p(x,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){const w=d[x.type];let I;if(w){const C=Fn[w];I=Zp.clone(C.uniforms)}else I=x.uniforms;return I}function b(x,w){let I=h.get(w);return I!==void 0?++I.usedTimes:(I=new Zx(s,w,x,i),l.push(I),h.set(w,I)),I}function y(x){if(--x.usedTimes===0){const w=l.indexOf(x);l[w]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function E(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:v,acquireProgram:b,releaseProgram:y,releaseShaderCache:T,programs:l,dispose:E}}function nv(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function iv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Gh(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Vh(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,_,g,p){let v=s[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:m,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:p},s[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=m,v.materialVariant=o(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=g,v.group=p),e++,v}function c(d,f,m,_,g,p,v){v.reversedDepth===!0&&(g=-g);const b=a(d,f,m,_,g,p);m.transmission>0?n.push(b):m.transparent===!0?i.push(b):t.push(b)}function l(d,f,m,_,g,p){const v=a(d,f,m,_,g,p);m.transmission>0?n.unshift(v):m.transparent===!0?i.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||iv),n.length>1&&n.sort(f||Gh),i.length>1&&i.sort(f||Gh)}function u(){for(let d=e,f=s.length;d<f;d++){const m=s[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:c,unshift:l,finish:u,sort:h}}function sv(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new Vh,s.set(n,[o])):i>=r.length?(o=new Vh,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function rv(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Me};break;case"SpotLight":t={position:new D,direction:new D,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":t={color:new Me,position:new D,halfWidth:new D,halfHeight:new D};break}return s[e.id]=t,t}}}function ov(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let av=0;function cv(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function lv(s){const e=new rv,t=ov(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const i=new D,r=new He,o=new He;function a(l){let h=0,u=0,d=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,v=0,b=0,y=0,T=0,E=0,x=0,w=0,I=0,C=0;l.sort(cv);for(let F=0,q=l.length;F<q;F++){const P=l[F],V=P.color,Z=P.intensity,G=P.distance;let ie=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Wi?ie=P.shadow.map.texture:ie=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=V.r*Z,u+=V.g*Z,d+=V.b*Z;else if(P.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(P.sh.coefficients[$],Z);C++}else if(P.isSunLight){const $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const ee=P.shadow,ne=t.get(P);ne.shadowIntensity=ee.intensity,ne.shadowBias=ee.bias,ne.shadowNormalBias=ee.normalBias,ne.shadowRadius=ee.radius,ne.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),n.sunShadow[m]=ne,n.sunShadowMap[m]=ie;const be=ee.getViewportCount();for(let W=0;W<be;W++)n.sunShadowMatrix[_+W]=ee.getMatrix(W),n.sunShadowCascade[_+W]=ee._cascadeData[W];_+=be,m++}n.sun[f]=$,f++}else if(P.isDirectionalLight){const $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const ee=P.shadow,ne=t.get(P);ne.shadowIntensity=ee.intensity,ne.shadowBias=ee.bias,ne.shadowNormalBias=ee.normalBias,ne.shadowRadius=ee.radius,ne.shadowMapSize=ee.mapSize,n.directionalShadow[g]=ne,n.directionalShadowMap[g]=ie,n.directionalShadowMatrix[g]=P.shadow.matrix,T++}n.directional[g]=$,g++}else if(P.isSpotLight){const $=e.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(V).multiplyScalar(Z),$.distance=G,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,n.spot[v]=$;const ee=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,ee.updateMatrices(P),P.castShadow&&I++),n.spotLightMatrix[v]=ee.matrix,P.castShadow){const ne=t.get(P);ne.shadowIntensity=ee.intensity,ne.shadowBias=ee.bias,ne.shadowNormalBias=ee.normalBias,ne.shadowRadius=ee.radius,ne.shadowMapSize=ee.mapSize,n.spotShadow[v]=ne,n.spotShadowMap[v]=ie,x++}v++}else if(P.isRectAreaLight){const $=e.get(P);$.color.copy(V).multiplyScalar(Z),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),n.rectArea[b]=$,b++}else if(P.isPointLight){const $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){const ee=P.shadow,ne=t.get(P);ne.shadowIntensity=ee.intensity,ne.shadowBias=ee.bias,ne.shadowNormalBias=ee.normalBias,ne.shadowRadius=ee.radius,ne.shadowMapSize=ee.mapSize,ne.shadowCameraNear=ee.camera.near,ne.shadowCameraFar=ee.camera.far,n.pointShadow[p]=ne,n.pointShadowMap[p]=ie,n.pointShadowMatrix[p]=P.shadow.matrix,E++}n.point[p]=$,p++}else if(P.isHemisphereLight){const $=e.get(P);$.skyColor.copy(P.color).multiplyScalar(Z),$.groundColor.copy(P.groundColor).multiplyScalar(Z),n.hemi[y]=$,y++}}b>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const N=n.hash;(N.sunLength!==f||N.directionalLength!==g||N.pointLength!==p||N.spotLength!==v||N.rectAreaLength!==b||N.hemiLength!==y||N.numSunShadows!==m||N.numDirectionalShadows!==T||N.numPointShadows!==E||N.numSpotShadows!==x||N.numSpotMaps!==w||N.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=g,n.spot.length=v,n.rectArea.length=b,n.point.length=p,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-I,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=C,N.sunLength=f,N.directionalLength=g,N.pointLength=p,N.spotLength=v,N.rectAreaLength=b,N.hemiLength=y,N.numSunShadows=m,N.numDirectionalShadows=T,N.numPointShadows=E,N.numSpotShadows=x,N.numSpotMaps=w,N.numLightProbes=C,n.version=av++)}function c(l,h){let u=0,d=0,f=0,m=0,_=0,g=0;const p=h.matrixWorldInverse;for(let v=0,b=l.length;v<b;v++){const y=l[v];if(y.isSunLight){const T=n.sun[u];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(p),u++}else if(y.isDirectionalLight){const T=n.directional[d];T.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(p),d++}else if(y.isSpotLight){const T=n.spot[m];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(p),m++}else if(y.isRectAreaLight){const T=n.rectArea[_];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){const T=n.point[f];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){const T=n.hemi[g];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:n}}function Wh(s){const e=new lv(s),t=[],n=[],i=[];function r(u){h.camera=u,t.length=0,n.length=0,i.length=0}function o(u){u.isLightProbeGrid?i.push(u):t.push(u)}function a(u){n.push(u)}function c(){e.setup(t),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function hv(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new Wh(s),e.set(i,[a])):r>=o.length?(a=new Wh(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const uv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,fv=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],pv=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Xh=new He,Xs=new D,ya=new D;function mv(s,e,t){let n=new xr;const i=new ke,r=new ke,o=new ot,a=new em,c=new tm,l={},h=t.maxTextureSize,u={[di]:tn,[tn]:di,[pn]:pn},d=new Kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:uv,fragmentShader:dv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new Mt;m.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ge(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nr;let p=this.type;this.render=function(E,x,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===wf&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=nr);const I=s.getRenderTarget(),C=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),F=s.state;F.setBlending(xs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const q=p!==this.type;q&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(V=>V.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,V=E.length;P<V;P++){const Z=E[P],G=Z.shadow;if(G===void 0){Le("WebGLShadowMap:",Z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const ie=G.getFrameExtents();i.multiply(ie),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ie.x),i.x=r.x*ie.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ie.y),i.y=r.y*ie.y,G.mapSize.y=r.y));const $=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=$,G.map===null||q===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ys){if(Z.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Vn(i.x,i.y,{format:Wi,type:$n,minFilter:zt,magFilter:zt,generateMipmaps:!1}),G.map.texture.name=Z.name+".shadowMap",G.map.depthTexture=new As(i.x,i.y,mn),G.map.depthTexture.name=Z.name+".shadowMapDepth",G.map.depthTexture.format=Ei,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=At,G.map.depthTexture.magFilter=At}else Z.isPointLight?(G.map=new sl(i.x),G.map.depthTexture=new nd(i.x,qn)):(G.map=new Vn(i.x,i.y),G.map.depthTexture=new As(i.x,i.y,qn)),G.map.depthTexture.name=Z.name+".shadowMap",G.map.depthTexture.format=Ei,this.type===nr?(G.map.depthTexture.compareFunction=$?Hu:zu,G.map.depthTexture.minFilter=zt,G.map.depthTexture.magFilter=zt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=At,G.map.depthTexture.magFilter=At);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==i.x||G.map.height!==i.y)&&G.map.setSize(i.x,i.y);const ee=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Z.isPointLight!==!0&&G.updateMatrices(Z,w);const ne=G.camera.layers.mask&4294967294?G.camera.layers:w.layers;for(let be=0;be<ee;be++){const W=G.getCamera(be);if(Z.isPointLight){const z=G.camera,te=G.matrix,ce=Z.distance||z.far;ce!==z.far&&(z.far=ce,z.updateProjectionMatrix()),Xs.setFromMatrixPosition(Z.matrixWorld),z.position.copy(Xs),ya.copy(z.position),ya.add(fv[be]),z.up.copy(pv[be]),z.lookAt(ya),z.updateMatrixWorld(),te.makeTranslation(-Xs.x,-Xs.y,-Xs.z),Xh.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Xh,z.coordinateSystem,z.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,be),s.clear();else{be===0&&(s.setRenderTarget(G.map),s.clear());const z=G.getViewport(be);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),F.viewport(o)}n=G.getFrustum(be),y(x,w,W,Z,ne,this.type)}G.isPointLightShadow!==!0&&this.type===Ys&&v(G,w),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(I,C,N)};function v(E,x){const w=e.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Vn(i.x,i.y,{format:Wi,type:$n}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(x,null,w,d,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(x,null,w,f,_,null)}function b(E,x,w,I){let C=null;const N=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)C=N;else if(C=w.isPointLight===!0?c:a,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const F=C.uuid,q=x.uuid;let P=l[F];P===void 0&&(P={},l[F]=P);let V=P[q];V===void 0&&(V=C.clone(),P[q]=V,x.addEventListener("dispose",T)),C=V}if(C.visible=x.visible,C.wireframe=x.wireframe,I===Ys?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:u[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const F=s.properties.get(C);F.light=w}return C}function y(E,x,w,I,C,N){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&N===Ys)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);const P=e.update(E),V=E.material;if(Array.isArray(V)){const Z=P.groups;for(let G=0,ie=Z.length;G<ie;G++){const $=Z[G],ee=V[$.materialIndex];if(ee&&ee.visible){const ne=b(E,ee,I,N);E.onBeforeShadow(s,E,x,w,P,ne,$),s.renderBufferDirect(w,null,P,ne,E,$),E.onAfterShadow(s,E,x,w,P,ne,$)}}}else if(V.visible){const Z=b(E,V,I,N);E.onBeforeShadow(s,E,x,w,P,Z,null),s.renderBufferDirect(w,null,P,Z,E,null),E.onAfterShadow(s,E,x,w,P,Z,null)}}const q=E.children;for(let P=0,V=q.length;P<V;P++)y(q[P],x,w,I,C,N)}function T(E){E.target.removeEventListener("dispose",T);for(const w in l){const I=l[w],C=E.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function gv(s,e){function t(){let R=!1;const Q=new ot;let K=null;const de=new ot(0,0,0,0);return{setMask:function(ae){K!==ae&&!R&&(s.colorMask(ae,ae,ae,ae),K=ae)},setLocked:function(ae){R=ae},setClear:function(ae,he,Ce,Ve,re){re===!0&&(ae*=Ve,he*=Ve,Ce*=Ve),Q.set(ae,he,Ce,Ve),de.equals(Q)===!1&&(s.clearColor(ae,he,Ce,Ve),de.copy(Q))},reset:function(){R=!1,K=null,de.set(-1,0,0,0)}}}function n(){let R=!1,Q=!1,K=null,de=null,ae=null;return{setReversed:function(he){if(Q!==he){const Ce=e.get("EXT_clip_control");he?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),Q=he;const Ve=ae;ae=null,this.setClear(Ve)}},getReversed:function(){return Q},setTest:function(he){he?oe(s.DEPTH_TEST):Re(s.DEPTH_TEST)},setMask:function(he){K!==he&&!R&&(s.depthMask(he),K=he)},setFunc:function(he){if(Q&&(he=ip[he]),de!==he){switch(he){case Da:s.depthFunc(s.NEVER);break;case Ua:s.depthFunc(s.ALWAYS);break;case Fa:s.depthFunc(s.LESS);break;case hr:s.depthFunc(s.LEQUAL);break;case Oa:s.depthFunc(s.EQUAL);break;case ka:s.depthFunc(s.GEQUAL);break;case Ba:s.depthFunc(s.GREATER);break;case za:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}de=he}},setLocked:function(he){R=he},setClear:function(he){ae!==he&&(ae=he,Q&&(he=1-he),s.clearDepth(he))},reset:function(){R=!1,K=null,de=null,ae=null,Q=!1}}}function i(){let R=!1,Q=null,K=null,de=null,ae=null,he=null,Ce=null,Ve=null,re=null;return{setTest:function(Pe){R||(Pe?oe(s.STENCIL_TEST):Re(s.STENCIL_TEST))},setMask:function(Pe){Q!==Pe&&!R&&(s.stencilMask(Pe),Q=Pe)},setFunc:function(Pe,Be,_e){(K!==Pe||de!==Be||ae!==_e)&&(s.stencilFunc(Pe,Be,_e),K=Pe,de=Be,ae=_e)},setOp:function(Pe,Be,_e){(he!==Pe||Ce!==Be||Ve!==_e)&&(s.stencilOp(Pe,Be,_e),he=Pe,Ce=Be,Ve=_e)},setLocked:function(Pe){R=Pe},setClear:function(Pe){re!==Pe&&(s.clearStencil(Pe),re=Pe)},reset:function(){R=!1,Q=null,K=null,de=null,ae=null,he=null,Ce=null,Ve=null,re=null}}}const r=new t,o=new n,a=new i;let c={};const l=new WeakMap;let h={},u={},d={},f=new WeakMap,m=[],_=null,g=!1,p=null,v=null,b=null,y=null,T=null,E=null,x=null,w=new Me(0,0,0),I=0,C=!1,N=null,F=null,q=null,P=null,V=null;const Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,ie=0;const $=s.getParameter(s.VERSION);$.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec($)[1]),G=ie>=1):$.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),G=ie>=2);let ee=null,ne={};const be=s.getParameter(s.SCISSOR_BOX),W=s.getParameter(s.VIEWPORT),z=new ot().fromArray(be),te=new ot().fromArray(W);function ce(R,Q,K,de){const ae=new Uint8Array(4),he=s.createTexture();s.bindTexture(R,he),s.texParameteri(R,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(R,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ce=0;Ce<K;Ce++)R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY?s.texImage3D(Q,0,s.RGBA,1,1,de,0,s.RGBA,s.UNSIGNED_BYTE,ae):s.texImage2D(Q+Ce,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ae);return he}const ve={};ve[s.TEXTURE_2D]=ce(s.TEXTURE_2D,s.TEXTURE_2D,1),ve[s.TEXTURE_CUBE_MAP]=ce(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[s.TEXTURE_2D_ARRAY]=ce(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ve[s.TEXTURE_3D]=ce(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(s.DEPTH_TEST),o.setFunc(hr),Qt(!1),pt(Rl),oe(s.CULL_FACE),Ot(xs);function oe(R){h[R]!==!0&&(s.enable(R),h[R]=!0)}function Re(R){h[R]!==!1&&(s.disable(R),h[R]=!1)}function Xe(R,Q){return d[R]!==Q?(s.bindFramebuffer(R,Q),d[R]=Q,R===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=Q),R===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=Q),!0):!1}function Ee(R,Q){let K=m,de=!1;if(R){K=f.get(Q),K===void 0&&(K=[],f.set(Q,K));const ae=R.textures;if(K.length!==ae.length||K[0]!==s.COLOR_ATTACHMENT0){for(let he=0,Ce=ae.length;he<Ce;he++)K[he]=s.COLOR_ATTACHMENT0+he;K.length=ae.length,de=!0}}else K[0]!==s.BACK&&(K[0]=s.BACK,de=!0);de&&s.drawBuffers(K)}function je(R){return _!==R?(s.useProgram(R),_=R,!0):!1}const at={[fs]:s.FUNC_ADD,[Tf]:s.FUNC_SUBTRACT,[Ef]:s.FUNC_REVERSE_SUBTRACT};at[Af]=s.MIN,at[Rf]=s.MAX;const Ye={[Mu]:s.ZERO,[io]:s.ONE,[Cf]:s.SRC_COLOR,[Su]:s.SRC_ALPHA,[Uf]:s.SRC_ALPHA_SATURATE,[Nf]:s.DST_COLOR,[Pf]:s.DST_ALPHA,[Lf]:s.ONE_MINUS_SRC_COLOR,[bu]:s.ONE_MINUS_SRC_ALPHA,[Df]:s.ONE_MINUS_DST_COLOR,[If]:s.ONE_MINUS_DST_ALPHA,[Ff]:s.CONSTANT_COLOR,[Of]:s.ONE_MINUS_CONSTANT_COLOR,[kf]:s.CONSTANT_ALPHA,[Bf]:s.ONE_MINUS_CONSTANT_ALPHA};function Ot(R,Q,K,de,ae,he,Ce,Ve,re,Pe){if(R===xs){g===!0&&(Re(s.BLEND),g=!1);return}if(g===!1&&(oe(s.BLEND),g=!0),R!==yu){if(R!==p||Pe!==C){if((v!==fs||T!==fs)&&(s.blendEquation(s.FUNC_ADD),v=fs,T=fs),Pe)switch(R){case ir:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Cl:s.blendFunc(s.ONE,s.ONE);break;case Ll:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Pl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ne("WebGLState: Invalid blending: ",R);break}else switch(R){case ir:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Cl:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ll:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pl:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",R);break}b=null,y=null,E=null,x=null,w.set(0,0,0),I=0,p=R,C=Pe}return}ae=ae||Q,he=he||K,Ce=Ce||de,(Q!==v||ae!==T)&&(s.blendEquationSeparate(at[Q],at[ae]),v=Q,T=ae),(K!==b||de!==y||he!==E||Ce!==x)&&(s.blendFuncSeparate(Ye[K],Ye[de],Ye[he],Ye[Ce]),b=K,y=de,E=he,x=Ce),(Ve.equals(w)===!1||re!==I)&&(s.blendColor(Ve.r,Ve.g,Ve.b,re),w.copy(Ve),I=re),p=R,C=!1}function wt(R,Q){R.side===pn?Re(s.CULL_FACE):oe(s.CULL_FACE);let K=R.side===tn;Q&&(K=!K),Qt(K),R.blending===ir&&R.transparent===!1?Ot(xs):Ot(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),r.setMask(R.colorWrite);const de=R.stencilWrite;a.setTest(de),de&&(a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Pt(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?oe(s.SAMPLE_ALPHA_TO_COVERAGE):Re(s.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(R){N!==R&&(R?s.frontFace(s.CW):s.frontFace(s.CCW),N=R)}function pt(R){R!==Sf?(oe(s.CULL_FACE),R!==F&&(R===Rl?s.cullFace(s.BACK):R===bf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Re(s.CULL_FACE),F=R}function In(R){R!==q&&(G&&s.lineWidth(R),q=R)}function Pt(R,Q,K){R?(oe(s.POLYGON_OFFSET_FILL),(P!==Q||V!==K)&&(P=Q,V=K,o.getReversed()&&(Q=-Q,K=-K),s.polygonOffset(Q,K))):Re(s.POLYGON_OFFSET_FILL)}function cn(R){R?oe(s.SCISSOR_TEST):Re(s.SCISSOR_TEST)}function ln(R){R===void 0&&(R=s.TEXTURE0+Z-1),ee!==R&&(s.activeTexture(R),ee=R)}function hn(R,Q,K){K===void 0&&(ee===null?K=s.TEXTURE0+Z-1:K=ee);let de=ne[K];de===void 0&&(de={type:void 0,texture:void 0},ne[K]=de),(de.type!==R||de.texture!==Q)&&(ee!==K&&(s.activeTexture(K),ee=K),s.bindTexture(R,Q||ve[R]),de.type=R,de.texture=Q)}function U(){const R=ne[ee];R!==void 0&&R.type!==void 0&&(s.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function un(){try{s.compressedTexImage2D(...arguments)}catch(R){Ne("WebGLState:",R)}}function ut(){try{s.compressedTexImage3D(...arguments)}catch(R){Ne("WebGLState:",R)}}function dt(){try{s.texSubImage2D(...arguments)}catch(R){Ne("WebGLState:",R)}}function ge(){try{s.texSubImage3D(...arguments)}catch(R){Ne("WebGLState:",R)}}function Tt(){try{s.compressedTexSubImage2D(...arguments)}catch(R){Ne("WebGLState:",R)}}function Ie(){try{s.compressedTexSubImage3D(...arguments)}catch(R){Ne("WebGLState:",R)}}function De(){try{s.texStorage2D(...arguments)}catch(R){Ne("WebGLState:",R)}}function A(){try{s.texStorage3D(...arguments)}catch(R){Ne("WebGLState:",R)}}function M(){try{s.texImage2D(...arguments)}catch(R){Ne("WebGLState:",R)}}function k(){try{s.texImage3D(...arguments)}catch(R){Ne("WebGLState:",R)}}function se(R){return u[R]!==void 0?u[R]:s.getParameter(R)}function j(R,Q){u[R]!==Q&&(s.pixelStorei(R,Q),u[R]=Q)}function le(R){z.equals(R)===!1&&(s.scissor(R.x,R.y,R.z,R.w),z.copy(R))}function pe(R){te.equals(R)===!1&&(s.viewport(R.x,R.y,R.z,R.w),te.copy(R))}function Y(R,Q){let K=l.get(Q);K===void 0&&(K=new WeakMap,l.set(Q,K));let de=K.get(R);de===void 0&&(de=s.getUniformBlockIndex(Q,R.name),s.uniformBlockBinding(Q,de,de),K.set(R,de))}function J(R,Q,K){const ae=l.get(Q).get(R);c[ae]!==K&&(s.bindBufferBase(s.UNIFORM_BUFFER,ae,K),c[ae]=K)}function ue(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},ee=null,ne={},d={},c={},f=new WeakMap,m=[],_=null,g=!1,p=null,v=null,b=null,y=null,T=null,E=null,x=null,w=new Me(0,0,0),I=0,C=!1,N=null,F=null,q=null,P=null,V=null,z.set(0,0,s.canvas.width,s.canvas.height),te.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:oe,disable:Re,bindFramebuffer:Xe,drawBuffers:Ee,useProgram:je,setBlending:Ot,setMaterial:wt,setFlipSided:Qt,setCullFace:pt,setLineWidth:In,setPolygonOffset:Pt,setScissorTest:cn,activeTexture:ln,bindTexture:hn,unbindTexture:U,compressedTexImage2D:un,compressedTexImage3D:ut,texImage2D:M,texImage3D:k,pixelStorei:j,getParameter:se,updateUBOMapping:Y,uniformBlockBinding:J,texStorage2D:De,texStorage3D:A,texSubImage2D:dt,texSubImage3D:ge,compressedTexSubImage2D:Tt,compressedTexSubImage3D:Ie,scissor:le,viewport:pe,reset:ue}}function _v(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ke,h=new WeakMap,u=new Set;let d;const f=new WeakMap,m=new Set,_=new FinalizationRegistry(A=>m.delete(A));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,M){return g?new OffscreenCanvas(A,M):gr("canvas")}function v(A,M,k){let se=1;const j=De(A);if((j.width>k||j.height>k)&&(se=k/Math.max(j.width,j.height)),se<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const le=Math.floor(se*j.width),pe=Math.floor(se*j.height);d===void 0&&(d=p(le,pe));const Y=M?p(le,pe):d;return Y.width=le,Y.height=pe,Y.getContext("2d").drawImage(A,0,0,le,pe),Le("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+le+"x"+pe+")."),Y}else return"data"in A&&Le("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function b(A){return A.generateMipmaps}function y(A){s.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(A,M,k,se,j,le=!1){if(A!==null){if(s[A]!==void 0)return s[A];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let pe;se&&(pe=e.get("EXT_texture_norm16"),pe||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=M;if(M===s.RED&&(k===s.FLOAT&&(Y=s.R32F),k===s.HALF_FLOAT&&(Y=s.R16F),k===s.UNSIGNED_BYTE&&(Y=s.R8),k===s.UNSIGNED_SHORT&&pe&&(Y=pe.R16_EXT),k===s.SHORT&&pe&&(Y=pe.R16_SNORM_EXT)),M===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(Y=s.R8UI),k===s.UNSIGNED_SHORT&&(Y=s.R16UI),k===s.UNSIGNED_INT&&(Y=s.R32UI),k===s.BYTE&&(Y=s.R8I),k===s.SHORT&&(Y=s.R16I),k===s.INT&&(Y=s.R32I)),M===s.RG&&(k===s.FLOAT&&(Y=s.RG32F),k===s.HALF_FLOAT&&(Y=s.RG16F),k===s.UNSIGNED_BYTE&&(Y=s.RG8),k===s.UNSIGNED_SHORT&&pe&&(Y=pe.RG16_EXT),k===s.SHORT&&pe&&(Y=pe.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(Y=s.RG8UI),k===s.UNSIGNED_SHORT&&(Y=s.RG16UI),k===s.UNSIGNED_INT&&(Y=s.RG32UI),k===s.BYTE&&(Y=s.RG8I),k===s.SHORT&&(Y=s.RG16I),k===s.INT&&(Y=s.RG32I)),M===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),k===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),k===s.UNSIGNED_INT&&(Y=s.RGB32UI),k===s.BYTE&&(Y=s.RGB8I),k===s.SHORT&&(Y=s.RGB16I),k===s.INT&&(Y=s.RGB32I)),M===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),k===s.UNSIGNED_INT&&(Y=s.RGBA32UI),k===s.BYTE&&(Y=s.RGBA8I),k===s.SHORT&&(Y=s.RGBA16I),k===s.INT&&(Y=s.RGBA32I)),M===s.RGB&&(k===s.UNSIGNED_SHORT&&pe&&(Y=pe.RGB16_EXT),k===s.SHORT&&pe&&(Y=pe.RGB16_SNORM_EXT),k===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&(Y=s.R11F_G11F_B10F)),M===s.RGBA){const J=le?xo:$e.getTransfer(j);k===s.FLOAT&&(Y=s.RGBA32F),k===s.HALF_FLOAT&&(Y=s.RGBA16F),k===s.UNSIGNED_BYTE&&(Y=J===it?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT&&pe&&(Y=pe.RGBA16_EXT),k===s.SHORT&&pe&&(Y=pe.RGBA16_SNORM_EXT),k===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function x(A,M){let k;return A?M===null||M===qn||M===Ts?k=s.DEPTH24_STENCIL8:M===mn?k=s.DEPTH32F_STENCIL8:M===dr&&(k=s.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===qn||M===Ts?k=s.DEPTH_COMPONENT24:M===mn?k=s.DEPTH_COMPONENT32F:M===dr&&(k=s.DEPTH_COMPONENT16),k}function w(A,M){return b(A)===!0||A.isFramebufferTexture&&A.minFilter!==At&&A.minFilter!==zt?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function I(A){const M=new WeakRef(A);n.get(A).__ref=M,m.add(M),_.register(A,M,M)}function C(A){const M=n.get(A).__ref;M!==void 0&&(m.delete(M),_.unregister(M))}function N(A){q(A.target)}function F(A){P(A.target)}function q(A){A.removeEventListener("dispose",N),C(A),Z(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function P(A){A.removeEventListener("dispose",F),C(A),ie(A)}function V(){for(const A of m){const M=A.deref();M!==void 0&&(M.isRenderTarget===!0?P(M):q(M))}m.clear(),u.clear()}function Z(A){const M=n.get(A);if(M.__webglInit===void 0)return;const k=A.source,se=f.get(k);if(se){const j=se[M.__cacheKey];j.usedTimes--,j.usedTimes===0&&G(A),Object.keys(se).length===0&&f.delete(k)}n.remove(A)}function G(A){const M=n.get(A);s.deleteTexture(M.__webglTexture);const k=A.source,se=f.get(k);delete se[M.__cacheKey],o.memory.textures--}function ie(A){const M=n.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();const k=A.depthTexture;if(k&&k.renderTarget===A&&q(k),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let le=0;le<M.__webglFramebuffer[j].length;le++)s.deleteFramebuffer(M.__webglFramebuffer[j][le]);else s.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)s.deleteFramebuffer(M.__webglFramebuffer[j]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const se=A.textures;for(let j=0,le=se.length;j<le;j++){const pe=n.get(se[j]);pe.__webglTexture&&(s.deleteTexture(pe.__webglTexture),o.memory.textures--),n.remove(se[j])}n.remove(A)}let $=0;function ee(){$=0}function ne(){return $}function be(A){$=A}function W(){const A=$;return A>=i.maxTextures&&Le("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+i.maxTextures),$+=1,A}function z(A){const M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function te(A,M){const k=n.get(A);if(A.isVideoTexture&&Tt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){const se=A.image;if(se===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{wt(k,A,M);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+M)}function ce(A,M){const k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){wt(k,A,M);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+M)}function ve(A,M){const k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){wt(k,A,M);return}t.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+M)}function oe(A,M){const k=n.get(A);if(A.version>0&&k.__version!==A.version){Qt(k,A,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+M)}const Re={[ws]:s.REPEAT,[zn]:s.CLAMP_TO_EDGE,[mo]:s.MIRRORED_REPEAT},Xe={[At]:s.NEAREST,[Iu]:s.NEAREST_MIPMAP_NEAREST,[Zs]:s.NEAREST_MIPMAP_LINEAR,[zt]:s.LINEAR,[so]:s.LINEAR_MIPMAP_NEAREST,[Hn]:s.LINEAR_MIPMAP_LINEAR},Ee={[Kf]:s.NEVER,[Gu]:s.ALWAYS,[Yf]:s.LESS,[zu]:s.LEQUAL,[Zf]:s.EQUAL,[Hu]:s.GEQUAL,[Jf]:s.GREATER,[Qf]:s.NOTEQUAL};function je(A,M){if(M.type===mn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===zt||M.magFilter===so||M.magFilter===Zs||M.magFilter===Hn||M.minFilter===zt||M.minFilter===so||M.minFilter===Zs||M.minFilter===Hn)&&Le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,Re[M.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,Re[M.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,Re[M.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,Xe[M.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,Xe[M.minFilter]),M.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Ee[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===At||M.minFilter!==Zs&&M.minFilter!==Hn||M.type===mn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");s.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function at(A,M){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",N),I(M));const se=M.source;let j=f.get(se);j===void 0&&(j={},f.set(se,j));const le=z(M);if(le!==A.__cacheKey){j[le]===void 0&&(j[le]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,k=!0),j[le].usedTimes++;const pe=j[A.__cacheKey];pe!==void 0&&(j[A.__cacheKey].usedTimes--,pe.usedTimes===0&&G(M)),A.__cacheKey=le,A.__webglTexture=j[le].texture}return k}function Ye(A,M,k){return Math.floor(Math.floor(A/k)/M)}function Ot(A,M,k,se){const le=A.updateRanges;if(le.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,k,se,M.data);else{le.sort((R,Q)=>R.start-Q.start);let pe=0;for(let R=1;R<le.length;R++){const Q=le[pe],K=le[R],de=Q.start+Q.count,ae=Ye(K.start,M.width,4),he=Ye(Q.start,M.width,4);K.start<=de+1&&ae===he&&Ye(K.start+K.count-1,M.width,4)===ae?Q.count=Math.max(Q.count,K.start+K.count-Q.start):(++pe,le[pe]=K)}le.length=pe+1;const Y=t.getParameter(s.UNPACK_ROW_LENGTH),J=t.getParameter(s.UNPACK_SKIP_PIXELS),ue=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let R=0,Q=le.length;R<Q;R++){const K=le[R],de=Math.floor(K.start/4),ae=Math.ceil(K.count/4),he=de%M.width,Ce=Math.floor(de/M.width),Ve=ae,re=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,he),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(s.TEXTURE_2D,0,he,Ce,Ve,re,k,se,M.data)}A.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,Y),t.pixelStorei(s.UNPACK_SKIP_PIXELS,J),t.pixelStorei(s.UNPACK_SKIP_ROWS,ue)}}function wt(A,M,k){let se=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(se=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(se=s.TEXTURE_3D);const j=at(A,M),le=M.source;t.bindTexture(se,A.__webglTexture,s.TEXTURE0+k);const pe=n.get(le);if(le.version!==pe.__version||j===!0){if(t.activeTexture(s.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const re=$e.getPrimaries($e.workingColorSpace),Pe=M.colorSpace===ai?null:$e.getPrimaries(M.colorSpace),Be=M.colorSpace===ai||re===Pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let J=v(M.image,!1,i.maxTextureSize);J=Ie(M,J);const ue=r.convert(M.format,M.colorSpace),R=r.convert(M.type);let Q=E(M.internalFormat,ue,R,M.normalized,M.colorSpace,M.isVideoTexture);je(se,M);let K;const de=M.mipmaps,ae=M.isVideoTexture!==!0,he=pe.__version===void 0||j===!0,Ce=le.dataReady,Ve=w(M,J);if(M.isDepthTexture)Q=x(M.format===Ti,M.type),he&&(ae?t.texStorage2D(s.TEXTURE_2D,1,Q,J.width,J.height):t.texImage2D(s.TEXTURE_2D,0,Q,J.width,J.height,0,ue,R,null));else if(M.isDataTexture)if(de.length>0){ae&&he&&t.texStorage2D(s.TEXTURE_2D,Ve,Q,de[0].width,de[0].height);for(let re=0,Pe=de.length;re<Pe;re++)K=de[re],ae?Ce&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,K.width,K.height,ue,R,K.data):t.texImage2D(s.TEXTURE_2D,re,Q,K.width,K.height,0,ue,R,K.data);M.generateMipmaps=!1}else ae?(he&&t.texStorage2D(s.TEXTURE_2D,Ve,Q,J.width,J.height),Ce&&Ot(M,J,ue,R)):t.texImage2D(s.TEXTURE_2D,0,Q,J.width,J.height,0,ue,R,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ae&&he&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ve,Q,de[0].width,de[0].height,J.depth);for(let re=0,Pe=de.length;re<Pe;re++)if(K=de[re],M.format!==Tn)if(ue!==null)if(ae){if(Ce)if(M.layerUpdates.size>0){const Be=wh(K.width,K.height,M.format,M.type);for(const _e of M.layerUpdates){const nt=K.data.subarray(_e*Be/K.data.BYTES_PER_ELEMENT,(_e+1)*Be/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,_e,K.width,K.height,1,ue,nt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,0,K.width,K.height,J.depth,ue,K.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,re,Q,K.width,K.height,J.depth,0,K.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Ce&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,0,K.width,K.height,J.depth,ue,R,K.data):t.texImage3D(s.TEXTURE_2D_ARRAY,re,Q,K.width,K.height,J.depth,0,ue,R,K.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ae&&he&&t.texStorage2D(s.TEXTURE_2D,Ve,Q,de[0].width,de[0].height);for(let re=0,Pe=de.length;re<Pe;re++)K=de[re],M.format!==Tn?ue!==null?ae?Ce&&t.compressedTexSubImage2D(s.TEXTURE_2D,re,0,0,K.width,K.height,ue,K.data):t.compressedTexImage2D(s.TEXTURE_2D,re,Q,K.width,K.height,0,K.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Ce&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,K.width,K.height,ue,R,K.data):t.texImage2D(s.TEXTURE_2D,re,Q,K.width,K.height,0,ue,R,K.data)}else if(M.isDataArrayTexture)if(ae){if(he&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ve,Q,J.width,J.height,J.depth),Ce)if(M.layerUpdates.size>0){const re=wh(J.width,J.height,M.format,M.type);for(const Pe of M.layerUpdates){const Be=J.data.subarray(Pe*re/J.data.BYTES_PER_ELEMENT,(Pe+1)*re/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Pe,J.width,J.height,1,ue,R,Be)}M.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ue,R,J.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Q,J.width,J.height,J.depth,0,ue,R,J.data);else if(M.isData3DTexture)ae?(he&&t.texStorage3D(s.TEXTURE_3D,Ve,Q,J.width,J.height,J.depth),Ce&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ue,R,J.data)):t.texImage3D(s.TEXTURE_3D,0,Q,J.width,J.height,J.depth,0,ue,R,J.data);else if(M.isFramebufferTexture){if(he)if(ae)t.texStorage2D(s.TEXTURE_2D,Ve,Q,J.width,J.height);else{let re=J.width,Pe=J.height;for(let Be=0;Be<Ve;Be++)t.texImage2D(s.TEXTURE_2D,Be,Q,re,Pe,0,ue,R,null),re>>=1,Pe>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in s){const re=s.canvas;if(re.hasAttribute("layoutsubtree")||re.setAttribute("layoutsubtree","true"),J.parentNode!==re){re.appendChild(J),u.add(M),re.onpaint=Pe=>{const Be=Pe.changedElements;for(const _e of u)Be.includes(_e.image)&&(_e.needsUpdate=!0)},re.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,J);else{const Be=s.RGBA,_e=s.RGBA,nt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Be,_e,nt,J)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(de.length>0){if(ae&&he){const re=De(de[0]);t.texStorage2D(s.TEXTURE_2D,Ve,Q,re.width,re.height)}for(let re=0,Pe=de.length;re<Pe;re++)K=de[re],ae?Ce&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,ue,R,K):t.texImage2D(s.TEXTURE_2D,re,Q,ue,R,K);M.generateMipmaps=!1}else if(ae){if(he){const re=De(J);t.texStorage2D(s.TEXTURE_2D,Ve,Q,re.width,re.height)}Ce&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ue,R,J)}else t.texImage2D(s.TEXTURE_2D,0,Q,ue,R,J);b(M)&&M.mipmapsAutoUpdate===!0&&y(se),pe.__version=le.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Qt(A,M,k){if(M.image.length!==6)return;const se=at(A,M),j=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+k);const le=n.get(j);if(j.version!==le.__version||se===!0){t.activeTexture(s.TEXTURE0+k);const pe=$e.getPrimaries($e.workingColorSpace),Y=M.colorSpace===ai?null:$e.getPrimaries(M.colorSpace),J=M.colorSpace===ai||pe===Y?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const ue=M.isCompressedTexture||M.image[0].isCompressedTexture,R=M.image[0]&&M.image[0].isDataTexture,Q=[];for(let _e=0;_e<6;_e++)!ue&&!R?Q[_e]=v(M.image[_e],!0,i.maxCubemapSize):Q[_e]=R?M.image[_e].image:M.image[_e],Q[_e]=Ie(M,Q[_e]);const K=Q[0],de=r.convert(M.format,M.colorSpace),ae=r.convert(M.type);let he=E(M.internalFormat,de,ae,M.normalized,M.colorSpace);const Ce=M.isVideoTexture!==!0,Ve=le.__version===void 0||se===!0,re=j.dataReady;let Pe=w(M,K);je(s.TEXTURE_CUBE_MAP,M);let Be;if(M.isDepthTexture){if(he=x(M.format===Ti,M.type),Ve)if(Ce)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,he,K.width,K.height);else for(let _e=0;_e<6;_e++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,he,K.width,K.height,0,de,ae,null)}else if(ue){Ce&&Ve&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Pe,he,K.width,K.height);for(let _e=0;_e<6;_e++){Be=Q[_e].mipmaps;for(let nt=0;nt<Be.length;nt++){const It=Be[nt];M.format!==Tn?de!==null?Ce?re&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt,0,0,It.width,It.height,de,It.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt,he,It.width,It.height,0,It.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt,0,0,It.width,It.height,de,ae,It.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt,he,It.width,It.height,0,de,ae,It.data)}}}else{if(Be=M.mipmaps,Ce&&Ve){Be.length>0&&Pe++;const _e=De(Q[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Pe,he,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(R){Ce?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Q[_e].width,Q[_e].height,de,ae,Q[_e].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,he,Q[_e].width,Q[_e].height,0,de,ae,Q[_e].data);for(let nt=0;nt<Be.length;nt++){const pi=Be[nt].image[_e].image;Ce?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt+1,0,0,pi.width,pi.height,de,ae,pi.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt+1,he,pi.width,pi.height,0,de,ae,pi.data)}}else{Ce?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,de,ae,Q[_e]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,he,de,ae,Q[_e]);for(let nt=0;nt<Be.length;nt++){const It=Be[nt];Ce?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt+1,0,0,de,ae,It.image[_e]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,nt+1,he,de,ae,It.image[_e])}}}b(M)&&M.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),le.__version=j.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function pt(A,M,k,se,j,le){const pe=r.convert(k.format,k.colorSpace),Y=r.convert(k.type),J=E(k.internalFormat,pe,Y,k.normalized,k.colorSpace),ue=n.get(M),R=n.get(k);if(R.__renderTarget=M,!ue.__hasExternalTextures){const Q=Math.max(1,M.width>>le),K=Math.max(1,M.height>>le);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?t.texImage3D(j,le,J,Q,K,M.depth,0,pe,Y,null):t.texImage2D(j,le,J,Q,K,0,pe,Y,null)}t.bindFramebuffer(s.FRAMEBUFFER,A),ge(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,se,j,R.__webglTexture,0,dt(M)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,se,j,R.__webglTexture,le),t.bindFramebuffer(s.FRAMEBUFFER,null)}function In(A,M,k){if(s.bindRenderbuffer(s.RENDERBUFFER,A),M.depthBuffer){const se=M.depthTexture,j=se&&se.isDepthTexture?se.type:null,le=x(M.stencilBuffer,j),pe=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ge(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,dt(M),le,M.width,M.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,dt(M),le,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,le,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,A)}else{const se=M.textures;for(let j=0;j<se.length;j++){const le=se[j],pe=r.convert(le.format,le.colorSpace),Y=r.convert(le.type),J=E(le.internalFormat,pe,Y,le.normalized,le.colorSpace);ge(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,dt(M),J,M.width,M.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,dt(M),J,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,J,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Pt(A,M,k){const se=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=n.get(M.depthTexture);j.__renderTarget=M;const le=se?M.depthTexture.image[0]:M.depthTexture.image;(!j.__webglTexture||le.width!==M.width||le.height!==M.height)&&(le.width=M.width,le.height=M.height,M.depthTexture.needsUpdate=!0),se?oe(M.depthTexture,0):te(M.depthTexture,0);const pe=j.__webglTexture,Y=dt(M),J=se?s.TEXTURE_CUBE_MAP_POSITIVE_X+k:s.TEXTURE_2D,ue=M.depthTexture.format===Ti?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===Ei)ge(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ue,J,pe,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,ue,J,pe,0);else if(M.depthTexture.format===Ti)ge(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ue,J,pe,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,ue,J,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function cn(A){const M=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){const se=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),se){const j=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,se.removeEventListener("dispose",j)};se.addEventListener("dispose",j),M.__depthDisposeCallback=j}M.__boundDepthTexture=se}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let se=0;se<6;se++)Pt(M.__webglFramebuffer[se],A,se);else A.texture.mipmaps.length>0?Pt(M.__webglFramebuffer[0],A,0):Pt(M.__webglFramebuffer,A,0);else if(k){M.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[se]),M.__webglDepthbuffer[se]===void 0)M.__webglDepthbuffer[se]=s.createRenderbuffer(),In(M.__webglDepthbuffer[se],A,!1);else{const j=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=M.__webglDepthbuffer[se];s.bindRenderbuffer(s.RENDERBUFFER,le),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,le)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),In(M.__webglDepthbuffer,A,!1);else{const j=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,le),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,le)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ln(A,M,k){const se=n.get(A);M!==void 0&&pt(se.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&cn(A)}function hn(A){const M=A.texture,k=n.get(A),se=n.get(M);A.addEventListener("dispose",F),I(A);const j=A.textures,le=A.isWebGLCubeRenderTarget===!0,pe=j.length>1;if(pe||(se.__webglTexture===void 0&&(se.__webglTexture=s.createTexture()),se.__version=M.version,o.memory.textures++),le){k.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(M.mipmaps.length>0){k.__webglFramebuffer[Y]=[];for(let J=0;J<M.mipmaps.length;J++)k.__webglFramebuffer[Y][J]=s.createFramebuffer()}else k.__webglFramebuffer[Y]=s.createFramebuffer()}else{if(M.mipmaps.length>0){k.__webglFramebuffer=[];for(let Y=0;Y<M.mipmaps.length;Y++)k.__webglFramebuffer[Y]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(pe)for(let Y=0,J=j.length;Y<J;Y++){const ue=n.get(j[Y]);ue.__webglTexture===void 0&&(ue.__webglTexture=s.createTexture(),o.memory.textures++)}if(A.samples>0&&ge(A)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Y=0;Y<j.length;Y++){const J=j[Y];k.__webglColorRenderbuffer[Y]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[Y]);const ue=r.convert(J.format,J.colorSpace),R=r.convert(J.type),Q=E(J.internalFormat,ue,R,J.normalized,J.colorSpace,A.isXRRenderTarget===!0),K=dt(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,K,Q,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Y,s.RENDERBUFFER,k.__webglColorRenderbuffer[Y])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),In(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(le){t.bindTexture(s.TEXTURE_CUBE_MAP,se.__webglTexture),je(s.TEXTURE_CUBE_MAP,M);for(let Y=0;Y<6;Y++)if(M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)pt(k.__webglFramebuffer[Y][J],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,J);else pt(k.__webglFramebuffer[Y],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);b(M)?y(s.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let Y=0,J=j.length;Y<J;Y++){const ue=j[Y],R=n.get(ue);let Q=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Q=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Q,R.__webglTexture),je(Q,ue),pt(k.__webglFramebuffer,A,ue,s.COLOR_ATTACHMENT0+Y,Q,0),b(ue)&&y(Q)}t.unbindTexture()}else{let Y=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Y=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Y,se.__webglTexture),je(Y,M),M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)pt(k.__webglFramebuffer[J],A,M,s.COLOR_ATTACHMENT0,Y,J);else pt(k.__webglFramebuffer,A,M,s.COLOR_ATTACHMENT0,Y,0);b(M)?y(Y):M.mipmaps.length>0&&s.texParameteri(Y,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&cn(A)}function U(A){const M=A.textures;for(let k=0,se=M.length;k<se;k++){const j=M[k];if(b(j)&&j.mipmapsAutoUpdate===!0){const le=T(A),pe=n.get(j).__webglTexture;t.bindTexture(le,pe),y(le),t.unbindTexture()}}}const un=[];function ut(A){if(A.samples>0){if(ge(A)===!1){const M=A.textures,k=A.width,se=A.height;let j=s.COLOR_BUFFER_BIT;const le=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=n.get(A),Y=M.length>1;if(Y)for(let ue=0;ue<M.length;ue++)t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let ue=0;ue<M.length;ue++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),Y){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,pe.__webglColorRenderbuffer[ue]);const R=n.get(M[ue]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,R,0)}s.blitFramebuffer(0,0,k,se,0,0,k,se,j,s.NEAREST),c===!0&&(un.length=0,un.push(s.COLOR_ATTACHMENT0+ue),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&un.push(le),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,un))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Y)for(let ue=0;ue<M.length;ue++){t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,pe.__webglColorRenderbuffer[ue]);const R=n.get(M[ue]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.TEXTURE_2D,R,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){const M=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function dt(A){return Math.min(i.maxSamples,A.samples)}function ge(A){const M=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Tt(A){const M=o.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function Ie(A,M){const k=A.colorSpace,se=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==an&&k!==ai&&($e.getTransfer(k)===it?(se!==Tn||j!==rn)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",k)),M}function De(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=W,this.resetTextureUnits=ee,this.getTextureUnits=ne,this.setTextureUnits=be,this.setTexture2D=te,this.setTexture2DArray=ce,this.setTexture3D=ve,this.setTextureCube=oe,this.rebindTextures=ln,this.setupRenderTarget=hn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=cn,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=ge,this.dispose=V}function xv(s,e){function t(n,i=ai){let r;const o=$e.getTransfer(i);if(n===rn)return s.UNSIGNED_BYTE;if(n===Uc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Fc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Uu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Fu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nu)return s.BYTE;if(n===Du)return s.SHORT;if(n===dr)return s.UNSIGNED_SHORT;if(n===Dc)return s.INT;if(n===qn)return s.UNSIGNED_INT;if(n===mn)return s.FLOAT;if(n===$n)return s.HALF_FLOAT;if(n===Ou)return s.ALPHA;if(n===ku)return s.RGB;if(n===Tn)return s.RGBA;if(n===Ei)return s.DEPTH_COMPONENT;if(n===Ti)return s.DEPTH_STENCIL;if(n===Oc)return s.RED;if(n===kc)return s.RED_INTEGER;if(n===Wi)return s.RG;if(n===Bc)return s.RG_INTEGER;if(n===zc)return s.RGBA_INTEGER;if(n===ro||n===oo||n===ao||n===co)if(o===it)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ha||n===Ga||n===Va||n===Wa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xa||n===qa||n===$a||n===Ka||n===Ya||n===go||n===Za)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xa||n===qa)return o===it?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$a)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ka)return r.COMPRESSED_R11_EAC;if(n===Ya)return r.COMPRESSED_SIGNED_R11_EAC;if(n===go)return r.COMPRESSED_RG11_EAC;if(n===Za)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ja||n===Qa||n===ja||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===cc||n===lc||n===hc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ja)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qa)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ja)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ec)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tc)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nc)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ic)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sc)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rc)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oc)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ac)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cc)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lc)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hc)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===uc||n===dc||n===fc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===uc)return o===it?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pc||n===mc||n===_o||n===gc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===pc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_o)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const vv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yv=`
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

}`;class Mv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new id(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Kn({vertexShader:vv,fragmentShader:yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new Zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Sv extends $i{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null;const _=typeof XRWebGLBinding<"u",g=new Mv,p={},v=t.getContextAttributes();let b=null,y=null;const T=[],E=[],x=new ke;let w=null,I=null;const C=new Jt;C.viewport=new ot;const N=new Jt;N.viewport=new ot;const F=[C,N],q=new Tm;let P=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let te=T[z];return te===void 0&&(te=new jo,T[z]=te),te.getTargetRaySpace()},this.getControllerGrip=function(z){let te=T[z];return te===void 0&&(te=new jo,T[z]=te),te.getGripSpace()},this.getHand=function(z){let te=T[z];return te===void 0&&(te=new jo,T[z]=te),te.getHandSpace()};function Z(z){const te=E.indexOf(z.inputSource);if(te===-1)return;const ce=T[te];ce!==void 0&&(ce.update(z.inputSource,z.frame,l||o),ce.dispatchEvent({type:z.type,data:z.inputSource}))}function G(){i.removeEventListener("select",Z),i.removeEventListener("selectstart",Z),i.removeEventListener("selectend",Z),i.removeEventListener("squeeze",Z),i.removeEventListener("squeezestart",Z),i.removeEventListener("squeezeend",Z),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",ie);for(let z=0;z<T.length;z++){const te=E[z];te!==null&&(E[z]=null,T[z].disconnect(te))}P=null,V=null,g.reset();for(const z in p)delete p[z];if(e.setRenderTarget(b),f=null,d=null,u=null,i=null,y=null,W.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),I!==null){const z=I.camera;z.fov=I.fov,z.zoom=I.zoom,z.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(z){if(i=z,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",Z),i.addEventListener("selectstart",Z),i.addEventListener("selectend",Z),i.addEventListener("squeeze",Z),i.addEventListener("squeezestart",Z),i.addEventListener("squeezeend",Z),i.addEventListener("end",G),i.addEventListener("inputsourceschange",ie),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,ve=null,oe=null;v.depth&&(oe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=v.stencil?Ti:Ei,ve=v.stencil?Ts:qn);const Re={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Re),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Vn(d.textureWidth,d.textureHeight,{format:Tn,type:rn,depthTexture:new As(d.textureWidth,d.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const ce={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,ce),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Vn(f.framebufferWidth,f.framebufferHeight,{format:Tn,type:rn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),W.setContext(i),W.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ie(z){for(let te=0;te<z.removed.length;te++){const ce=z.removed[te],ve=E.indexOf(ce);ve>=0&&(E[ve]=null,T[ve].disconnect(ce))}for(let te=0;te<z.added.length;te++){const ce=z.added[te];let ve=E.indexOf(ce);if(ve===-1){for(let Re=0;Re<T.length;Re++)if(Re>=E.length){E.push(ce),ve=Re;break}else if(E[Re]===null){E[Re]=ce,ve=Re;break}if(ve===-1)break}const oe=T[ve];oe&&oe.connect(ce)}}function $(z,te){te===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(te.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(i===null)return;let te=z.near,ce=z.far;g.texture!==null&&(g.depthNear>0&&(te=g.depthNear),g.depthFar>0&&(ce=g.depthFar)),q.near=N.near=C.near=te,q.far=N.far=C.far=ce,(P!==q.near||V!==q.far)&&(i.updateRenderState({depthNear:q.near,depthFar:q.far}),P=q.near,V=q.far),q.layers.mask=z.layers.mask|6,C.layers.mask=q.layers.mask&-5,N.layers.mask=q.layers.mask&-3;const ve=z.parent,oe=q.cameras;$(q,ve);for(let Re=0;Re<oe.length;Re++)$(oe[Re],ve);q.projectionMatrix.copy(C.projectionMatrix),q.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&z.isPerspectiveCamera&&(I={camera:z,fov:z.fov,zoom:z.zoom}),ee(z,q,ve)};function ee(z,te,ce){ce===null?z.matrix.copy(te.matrixWorld):(z.matrix.copy(ce.matrixWorld),z.matrix.invert(),z.matrix.multiply(te.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(te.projectionMatrix),z.projectionMatrixInverse.copy(te.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Es*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(z){c=z,d!==null&&(d.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(q)},this.getCameraTexture=function(z){return p[z]};let ne=null;function be(z,te){if(h=te.getViewerPose(l||o),m=te,h!==null){const ce=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let ve=!1;ce.length!==q.cameras.length&&(q.cameras.length=0,ve=!0);for(let Ee=0;Ee<ce.length;Ee++){const je=ce[Ee];let at=null;if(f!==null)at=f.getViewport(je);else{const Ot=u.getViewSubImage(d,je);at=Ot.viewport,Ee===0&&(e.setRenderTargetTextures(y,Ot.colorTexture,Ot.depthStencilTexture),e.setRenderTarget(y))}let Ye=F[Ee];Ye===void 0&&(Ye=new Jt,Ye.layers.enable(Ee),Ye.viewport=new ot,F[Ee]=Ye),Ye.matrix.fromArray(je.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(je.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(at.x,at.y,at.width,at.height),Ee===0&&(q.matrix.copy(Ye.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),ve===!0&&q.cameras.push(Ye)}const oe=i.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const Ee=u.getDepthInformation(ce[0]);Ee&&Ee.isValid&&Ee.texture&&g.init(Ee,i.renderState)}if(oe&&oe.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let Ee=0;Ee<ce.length;Ee++){const je=ce[Ee].camera;if(je){let at=p[je];at||(at=new id,p[je]=at);const Ye=u.getCameraImage(je);at.sourceTexture=Ye}}}}for(let ce=0;ce<T.length;ce++){const ve=E[ce],oe=T[ce];ve!==null&&oe!==void 0&&oe.update(ve,te,l||o)}ne&&ne(z,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),m=null}const W=new ud;W.setAnimationLoop(be),this.setAnimationLoop=function(z){ne=z},this.dispose=function(){}}}const bv=new He,Md=new Fe;Md.set(-1,0,0,0,1,0,0,0,1);function wv(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,sd(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,v,b,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,v,b):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===tn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===tn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const v=e.get(p),b=v.envMap,y=v.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(bv.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Md),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,v,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=b*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Tv(s,e,t,n){let i={},r={};function o(v,b){const y=b.program;n.uniformBlockBinding(v,y,i[v.id])}function a(v,b){let y=i[v.id];y===void 0&&(m(v),y=c(v),i[v.id]=y,v.addEventListener("dispose",g));const T=b.program;n.updateUBOMapping(v,T);const E=e.render.frame;r[v.id]!==E&&(l(v),r[v.id]=E)}function c(v){const b=s.createBuffer(),y=v.__size,T=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,y,T),s.bindBuffer(s.UNIFORM_BUFFER,null),b}function l(v){const b=i[v.id],y=v.uniforms,T=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let E=0,x=y.length;E<x;E++){const w=y[E];if(Array.isArray(w))for(let I=0,C=w.length;I<C;I++)h(w[I],E,I,T);else h(w,E,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,b,y,T){if(d(v,b,y,T)===!0){const E=v.__offset,x=v.value;if(Array.isArray(x)){let w=0;for(let I=0;I<x.length;I++){const C=x[I],N=_(C,!0);u(C,v.__data,w),w+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,v.__data)}}function u(v,b,y){typeof v=="number"||typeof v=="boolean"?b[y]=v:v.isMatrix3?(b[y]=v.elements[0],b[y+1]=v.elements[1],b[y+2]=v.elements[2],b[y+3]=0,b[y+4]=v.elements[3],b[y+5]=v.elements[4],b[y+6]=v.elements[5],b[y+7]=0,b[y+8]=v.elements[6],b[y+9]=v.elements[7],b[y+10]=v.elements[8],b[y+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-y),y):v.toArray(b,y)}function d(v,b,y,T){const E=v.value,x=b+"_"+y;if(Array.isArray(E)){T[x]===void 0&&(T[x]=[]);const w=T[x];let I=!1;for(let C=0;C<E.length;C++)f(E[C],w,C)===!0&&(I=!0);return I}return f(E,T,x)}function f(v,b,y){if(b[y]===void 0)return typeof v=="number"||typeof v=="boolean"?b[y]=v:ArrayBuffer.isView(v)?b[y]=v.slice():b[y]=v.clone(),!0;{const T=b[y];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return b[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function m(v){const b=v.uniforms;let y=0;const T=16;for(let x=0,w=b.length;x<w;x++){const I=Array.isArray(b[x])?b[x]:[b[x]];for(let C=0,N=I.length;C<N;C++){const F=I[C],q=Array.isArray(F.value)?F.value:[F.value],P=Array.isArray(b[x])||Array.isArray(F.value);let V=y;for(let G=0,ie=q.length;G<ie;G++){const $=q[G],ee=_($,P),ne=y%T,be=ne%ee.boundary,W=ne+be;y+=be,W!==0&&T-W<ee.storage&&(y+=T-W),G===0&&(V=y),y+=ee.storage}const Z=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new Z((y-V)/Float32Array.BYTES_PER_ELEMENT),F.__offset=V}}const E=y%T;return E>0&&(y+=T-E),v.__size=y,v.__cache={},this}function _(v,b){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(v){const b=v.target;b.removeEventListener("dispose",g),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function p(){for(const v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:o,update:a,dispose:p}}const Ev=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Dn=null;function Av(){return Dn===null&&(Dn=new qc(Ev,16,16,Wi,$n),Dn.name="DFG_LUT",Dn.minFilter=zt,Dn.magFilter=zt,Dn.wrapS=zn,Dn.wrapT=zn,Dn.generateMipmaps=!1,Dn.needsUpdate=!0),Dn}class Sd{constructor(e={}){const{canvas:t=tp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=rn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const _=f,g=new Set([zc,Bc,kc]),p=new Set([rn,qn,dr,Ts,Uc,Fc]),v=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let T=null,E=null;const x=[],w=[];let I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let N=!1,F=null,q=null,P=null,V=null;this._outputColorSpace=Ut;let Z=0,G=0,ie=null,$=-1,ee=null;const ne=new ot,be=new ot;let W=null;const z=new Me(0);let te=0,ce=t.width,ve=t.height,oe=1,Re=null,Xe=null;const Ee=new ot(0,0,ce,ve),je=new ot(0,0,ce,ve);let at=!1;const Ye=new xr,Ot=new Kc;let wt=!1,Qt=!1;const pt=new He,In=new D,Pt=new ot,cn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ln=!1;function hn(){return ie===null?oe:1}let U=n;function un(S,L){return t.getContext(S,L)}let ut,dt,ge,Tt,Ie,De,A,M,k,se,j,le,pe,Y,J,ue,R,Q,K,de,ae,he,Ce;try{const S={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Nc}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",_e,!1),U===null){const L="webgl2";if(U=un(L,S),U===null)throw un(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(S){throw t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Ne("WebGLRenderer: "+S.message),S}function Ve(){ut=new P_(U),ut.init(),ae=new xv(U,ut),dt=new y_(U,ut,e,ae),ge=new gv(U,ut),dt.reversedDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),q=U.createFramebuffer(),P=U.createFramebuffer(),V=U.createFramebuffer(),Tt=new D_(U),Ie=new nv,De=new _v(U,ut,ge,Ie,dt,ae,Tt),A=new L_(C),M=new Fm(U),he=new x_(U,M),k=new I_(U,M,Tt,he),se=new F_(U,k,M,he,Tt),Q=new U_(U,dt,De),J=new M_(Ie),j=new tv(C,A,ut,dt,he,J),le=new wv(C,Ie),pe=new sv,Y=new hv(ut),R=new __(C,A,ge,se,m,c),ue=new mv(C,se,dt),Ce=new Tv(U,Tt,dt,ge),K=new v_(U,ut,Tt),de=new N_(U,ut,Tt),Tt.programs=j.programs,C.capabilities=dt,C.extensions=ut,C.properties=Ie,C.renderLists=pe,C.shadowMap=ue,C.state=ge,C.info=Tt}_!==rn&&(I=new k_(_,t.width,t.height,a,i,r));const re=new Sv(C,U);this.xr=re,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const S=ut.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=ut.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(S){S!==void 0&&(oe=S,this.setSize(ce,ve,!1))},this.getSize=function(S){return S.set(ce,ve)},this.setSize=function(S,L,X=!0){if(re.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=S,ve=L,t.width=Math.floor(S*oe),t.height=Math.floor(L*oe),X===!0&&(t.style.width=S+"px",t.style.height=L+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,S,L)},this.getDrawingBufferSize=function(S){return S.set(ce*oe,ve*oe).floor()},this.setDrawingBufferSize=function(S,L,X){ce=S,ve=L,oe=X,t.width=Math.floor(S*X),t.height=Math.floor(L*X),this.setViewport(0,0,S,L)},this.setEffects=function(S){if(_===rn){Ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let L=0;L<S.length;L++)if(S[L].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ne)},this.getViewport=function(S){return S.copy(Ee)},this.setViewport=function(S,L,X,O){S.isVector4?Ee.set(S.x,S.y,S.z,S.w):Ee.set(S,L,X,O),ge.viewport(ne.copy(Ee).multiplyScalar(hn()).round())},this.getScissor=function(S){return S.copy(je)},this.setScissor=function(S,L,X,O){S.isVector4?je.set(S.x,S.y,S.z,S.w):je.set(S,L,X,O),ge.scissor(be.copy(je).multiplyScalar(hn()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(S){ge.setScissorTest(at=S)},this.setOpaqueSort=function(S){Re=S},this.setTransparentSort=function(S){Xe=S},this.getClearColor=function(S){return S.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(S=!0,L=!0,X=!0){let O=0;if(S){let H=!1;if(ie!==null){const me=ie.texture.format;H=g.has(me)}if(H){const me=ie.texture.type,Se=p.has(me),fe=R.getClearColor(),ye=R.getClearAlpha(),Ae=fe.r,Oe=fe.g,Ze=fe.b;Se?(v[0]=Ae,v[1]=Oe,v[2]=Ze,v[3]=ye,U.clearBufferuiv(U.COLOR,0,v)):(b[0]=Ae,b[1]=Oe,b[2]=Ze,b[3]=ye,U.clearBufferiv(U.COLOR,0,b))}else O|=U.COLOR_BUFFER_BIT}L&&(O|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(O|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&U.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),F=S},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),R.dispose(),pe.dispose(),Y.dispose(),De.dispose(),Ie.dispose(),A.dispose(),se.dispose(),k.dispose(),he.dispose(),Ce.dispose(),j.dispose(),re.dispose(),re.removeEventListener("sessionstart",dl),re.removeEventListener("sessionend",fl),Ci.stop()};function Pe(S){S.preventDefault(),vo("WebGLRenderer: Context Lost."),N=!0}function Be(){vo("WebGLRenderer: Context Restored."),N=!1;const S=Tt.autoReset,L=ue.enabled,X=ue.autoUpdate,O=ue.needsUpdate,H=ue.type;Ve(),Tt.autoReset=S,ue.enabled=L,ue.autoUpdate=X,ue.needsUpdate=O,ue.type=H}function _e(S){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function nt(S){const L=S.target;L.removeEventListener("dispose",nt),It(L)}function It(S){pi(S),Ie.remove(S)}function pi(S){const L=Ie.get(S).programs;L!==void 0&&(L.forEach(function(X){j.releaseProgram(X)}),S.isShaderMaterial&&j.releaseShaderCache(S))}this.renderBufferDirect=function(S,L,X,O,H,me){L===null&&(L=cn);const Se=H.isMesh&&H.matrixWorld.determinantAffine()<0,fe=Od(S,L,X,O,H);ge.setMaterial(O,Se);let ye=X.index,Ae=1;if(O.wireframe===!0){if(ye=k.getWireframeAttribute(X),ye===void 0)return;Ae=2}const Oe=X.drawRange,Ze=X.attributes.position;let we=Oe.start*Ae,Je=(Oe.start+Oe.count)*Ae;me!==null&&(we=Math.max(we,me.start*Ae),Je=Math.min(Je,(me.start+me.count)*Ae)),ye!==null?(we=Math.max(we,0),Je=Math.min(Je,ye.count)):Ze!=null&&(we=Math.max(we,0),Je=Math.min(Je,Ze.count));const St=Je-we;if(St<0||St===1/0)return;he.setup(H,O,fe,X,ye);let ht,ct=K;if(ye!==null&&(ht=M.get(ye),ct=de,ct.setIndex(ht)),H.isMesh)O.wireframe===!0?(ge.setLineWidth(O.wireframeLinewidth*hn()),ct.setMode(U.LINES)):ct.setMode(U.TRIANGLES);else if(H.isLine){let Gt=O.linewidth;Gt===void 0&&(Gt=1),ge.setLineWidth(Gt*hn()),H.isLineSegments?ct.setMode(U.LINES):H.isLineLoop?ct.setMode(U.LINE_LOOP):ct.setMode(U.LINE_STRIP)}else H.isPoints?ct.setMode(U.POINTS):H.isSprite&&ct.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))ct.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Gt=H._multiDrawStarts,Te=H._multiDrawCounts,$t=H._multiDrawCount,tt=ye?M.get(ye).bytesPerElement:1,Li=Ie.get(O).currentProgram.getUniforms();for(let Vt=0;Vt<$t;Vt++)Li.setValue(U,"_gl_DrawID",Vt),ct.render(Gt[Vt]/tt,Te[Vt])}else if(H.isInstancedMesh)ct.renderInstances(we,St,H.count);else if(X.isInstancedBufferGeometry){const Gt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Te=Math.min(X.instanceCount,Gt);ct.renderInstances(we,St,Te)}else ct.render(we,St)};function ul(S,L,X,O){F!==null&&S.isNodeMaterial&&F.setObject(O,S),wt===!0&&J.setState(S,X,!1),S.transparent===!0&&S.side===pn&&S.forceSinglePass===!1?(S.side=tn,S.needsUpdate=!0,Fs(S,L,O),S.side=di,S.needsUpdate=!0,Fs(S,L,O),S.side=pn):Fs(S,L,O)}this.compile=function(S,L,X=null){X===null&&(X=S),F!==null&&F.renderStart(S,L,X),E=Y.get(X),E.init(L),w.push(E),X.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),S!==X&&S.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),E.setupLights(),F!==null&&F.updateLights(E.state.lightsArray),Qt=this.localClippingEnabled,wt=J.init(this.clippingPlanes,Qt),wt===!0&&J.setGlobalState(this.clippingPlanes,L),F!==null&&ue.render(E.state.shadowsArray,X,L);const O=new Set;return S.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const me=H.material;if(me)if(Array.isArray(me))for(let Se=0;Se<me.length;Se++){const fe=me[Se];ul(fe,X,L,H),O.add(fe)}else ul(me,X,L,H),O.add(me)}),E=w.pop(),F!==null&&F.renderEnd(),O},this.compileAsync=function(S,L,X=null){const O=this.compile(S,L,X);return new Promise(H=>{function me(){if(O.forEach(function(Se){const ye=Ie.get(Se).currentProgram;(ye===void 0||ye.isReady())&&O.delete(Se)}),O.size===0){H(S);return}setTimeout(me,10)}ut.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let zo=null;function Ud(S){zo&&zo(S)}function dl(){Ci.stop()}function fl(){Ci.start()}const Ci=new ud;Ci.setAnimationLoop(Ud),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(S){zo=S,re.setAnimationLoop(S),S===null?Ci.stop():Ci.start()},re.addEventListener("sessionstart",dl),re.addEventListener("sessionend",fl),this.render=function(S,L){if(L!==void 0&&L.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;F!==null&&F.renderStart(S,L);const X=re.enabled===!0&&re.isPresenting===!0,O=I!==null&&(ie===null||X)&&I.begin(C,ie);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(L),L=re.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,L,ie),E=Y.get(S,w.length),E.init(L),E.state.textureUnits=De.getTextureUnits(),w.push(E),pt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Ot.setFromArrayCamera(L):Ye.setFromProjectionMatrix(pt,En,L.reversedDepth),Qt=this.localClippingEnabled,wt=J.init(this.clippingPlanes,Qt),T=pe.get(S,x.length),T.init(),x.push(T),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){const Se=C.xr.getDepthSensingMesh();Se!==null&&Ho(Se,L,-1/0,C.sortObjects)}Ho(S,L,0,C.sortObjects),T.finish(),F!==null&&F.updateLights(E.state.lightsArray),C.sortObjects===!0&&T.sort(Re,Xe),ln=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,ln&&R.addToRenderList(T,S),this.info.autoReset===!0&&this.info.reset(),wt===!0&&J.beginShadows();const H=E.state.shadowsArray;if(ue.render(H,S,L),wt===!0&&J.endShadows(),(O&&I.hasRenderPass())===!1){const Se=T.opaque,fe=T.transmissive;if(E.setupLights(),L.isArrayCamera){const ye=L.cameras;if(fe.length>0)for(let Ae=0,Oe=ye.length;Ae<Oe;Ae++){const Ze=ye[Ae];ml(Se,fe,S,Ze)}ln&&R.render(S);for(let Ae=0,Oe=ye.length;Ae<Oe;Ae++){const Ze=ye[Ae];pl(T,S,Ze,Ze.viewport)}}else fe.length>0&&ml(Se,fe,S,L),ln&&R.render(S),pl(T,S,L)}ie!==null&&G===0&&(De.updateMultisampleRenderTarget(ie),De.updateRenderTargetMipmap(ie)),O&&I.end(C),S.isScene===!0&&S.onAfterRender(C,S,L),he.resetDefaultState(),$=-1,ee=null,w.pop(),w.length>0?(E=w[w.length-1],De.setTextureUnits(E.state.textureUnits),wt===!0&&J.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,F!==null&&F.renderEnd()};function Ho(S,L,X,O){if(S.visible===!1)return;if(S.layers.test(L.layers)){if(S.isGroup)X=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(L);else if(S.isLight)E.pushLight(S),S.castShadow&&E.pushShadow(S);else if(S.isSprite){const Se=L.isArrayCamera?Ot:Ye;if(!S.frustumCulled||S.intersectsFrustum(Se)){O&&Pt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(pt);const fe=se.update(S),ye=S.material;ye.visible&&T.push(S,fe,ye,X,Pt.z,null,L)}}else if(S.isMesh||S.isLine||S.isPoints){const Se=L.isArrayCamera?Ot:Ye;if(!S.frustumCulled||S.intersectsFrustum(Se)){const fe=se.update(S),ye=S.material;if(O&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Pt.copy(S.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Pt.copy(fe.boundingSphere.center)),Pt.applyMatrix4(S.matrixWorld).applyMatrix4(pt)),Array.isArray(ye)){const Ae=fe.groups;for(let Oe=0,Ze=Ae.length;Oe<Ze;Oe++){const we=Ae[Oe],Je=ye[we.materialIndex];Je&&Je.visible&&T.push(S,fe,Je,X,Pt.z,we,L)}}else ye.visible&&T.push(S,fe,ye,X,Pt.z,null,L)}}}const me=S.children;for(let Se=0,fe=me.length;Se<fe;Se++)Ho(me[Se],L,X,O)}function pl(S,L,X,O){const{opaque:H,transmissive:me,transparent:Se}=S;E.setupLightsView(X),wt===!0&&J.setGlobalState(C.clippingPlanes,X),O&&ge.viewport(ne.copy(O)),H.length>0&&Tr(H,L,X),me.length>0&&Tr(me,L,X),Se.length>0&&Tr(Se,L,X),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function ml(S,L,X,O){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[O.id]===void 0){const we=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[O.id]=new Vn(1,1,{generateMipmaps:!0,type:we?$n:rn,minFilter:Hn,samples:Math.max(4,dt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$e.workingColorSpace})}const me=E.state.transmissionRenderTarget[O.id],Se=O.viewport||ne;me.setSize(Se.z*C.transmissionResolutionScale,Se.w*C.transmissionResolutionScale);const fe=C.getRenderTarget(),ye=C.getActiveCubeFace(),Ae=C.getActiveMipmapLevel();C.setRenderTarget(me),C.getClearColor(z),te=C.getClearAlpha(),te<1&&C.setClearColor(16777215,.5),C.clear(),ln&&R.render(X);const Oe=C.toneMapping;C.toneMapping=li;const Ze=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),E.setupLightsView(O),wt===!0&&J.setGlobalState(C.clippingPlanes,O),Tr(S,X,O),De.updateMultisampleRenderTarget(me),De.updateRenderTargetMipmap(me),ut.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let Je=0,St=L.length;Je<St;Je++){const ht=L[Je],{object:ct,geometry:Gt,material:Te,group:$t}=ht;if(Te.side===pn&&ct.layers.test(O.layers)){const tt=Te.side;Te.side=tn,Te.needsUpdate=!0,gl(ct,X,O,Gt,Te,$t),Te.side=tt,Te.needsUpdate=!0,we=!0}}we===!0&&(De.updateMultisampleRenderTarget(me),De.updateRenderTargetMipmap(me))}C.setRenderTarget(fe,ye,Ae),C.setClearColor(z,te),Ze!==void 0&&(O.viewport=Ze),C.toneMapping=Oe}function Tr(S,L,X){const O=L.isScene===!0?L.overrideMaterial:null;for(let H=0,me=S.length;H<me;H++){const Se=S[H],{object:fe,geometry:ye,group:Ae}=Se;let Oe=Se.material;Oe.allowOverride===!0&&O!==null&&(Oe=O),fe.layers.test(X.layers)&&gl(fe,L,X,ye,Oe,Ae)}}function gl(S,L,X,O,H,me){F!==null&&H.isNodeMaterial&&F.setObject(S,H),S.onBeforeRender(C,L,X,O,H,me),S.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender(C,L,X,O,S,me),H.transparent===!0&&H.side===pn&&H.forceSinglePass===!1?(H.side=tn,H.needsUpdate=!0,C.renderBufferDirect(X,L,O,H,S,me),H.side=di,H.needsUpdate=!0,C.renderBufferDirect(X,L,O,H,S,me),H.side=pn):C.renderBufferDirect(X,L,O,H,S,me),S.onAfterRender(C,L,X,O,H,me)}function _l(S){let L=0;for(const X of S)X.texture!==null&&L++;return L}function Fs(S,L,X){L.isScene!==!0&&(L=cn);const O=Ie.get(S),H=E.state.lights,me=E.state.shadowsArray,Se=H.state.version,fe=j.getParameters(S,H.state,me,L,X,E.state.lightProbeGridArray),ye=j.getProgramCacheKey(fe);let Ae=O.programs;O.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?L.environment:null,O.fog=L.fog;const Oe=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;O.envMap=A.get(S.envMap||O.environment,Oe),O.envMapRotation=O.environment!==null&&S.envMap===null?L.environmentRotation:S.envMapRotation,Ae===void 0&&(S.addEventListener("dispose",nt),Ae=new Map,O.programs=Ae,O.programVariants=new Map);let Ze=Ae.get(ye);if(Ze!==void 0){if(O.currentProgram===Ze&&O.lightsStateVersion===Se)return vl(S,fe),Ze}else fe.uniforms=j.getUniforms(S),F!==null&&S.isNodeMaterial&&F.build(S,X,fe),S.onBeforeCompile(fe,C),Ze=j.acquireProgram(fe,ye),Ae.set(ye,Ze),O.uniforms=fe.uniforms;const we=O.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(we.clippingPlanes=J.uniform),vl(S,fe),O.needsLights=Bd(S),O.lightsStateVersion=Se,O.needsLights&&(we.ambientLightColor.value=H.state.ambient,we.lightProbe.value=H.state.probe,we.sunLights.value=H.state.sun,we.sunLightShadows.value=H.state.sunShadow,we.directionalLights.value=H.state.directional,we.directionalLightShadows.value=H.state.directionalShadow,we.spotLights.value=H.state.spot,we.spotLightShadows.value=H.state.spotShadow,we.rectAreaLights.value=H.state.rectArea,we.ltc_1.value=H.state.rectAreaLTC1,we.ltc_2.value=H.state.rectAreaLTC2,we.pointLights.value=H.state.point,we.pointLightShadows.value=H.state.pointShadow,we.hemisphereLights.value=H.state.hemi,we.sunShadowMatrix.value=H.state.sunShadowMatrix,we.sunShadowCascade.value=H.state.sunShadowCascade,we.directionalShadowMatrix.value=H.state.directionalShadowMatrix,we.spotLightMatrix.value=H.state.spotLightMatrix,we.spotLightMap.value=H.state.spotLightMap,we.pointShadowMatrix.value=H.state.pointShadowMatrix),O.numLightProbeGrids=_l(E.state.lightProbeGridArray),O.currentProgram=Ze,O.uniformsList=null,Ze}function Fd(S,L,X,O,H){const me=Ie.get(S),Se=me.currentProgram.id+","+O+","+H;let fe=me.programVariants.get(Se);return fe===void 0?(fe=Fs(S,L,X),me.programVariants.set(Se,fe)):(me.currentProgram=fe,me.uniformsList=null,me.outputColorSpace=O,me.toneMapping=H),fe}function xl(S){if(S.uniformsList===null){const L=S.currentProgram.getUniforms();S.uniformsList=lo.seqWithValue(L.seq,S.uniforms)}return S.uniformsList}function vl(S,L){const X=Ie.get(S);X.outputColorSpace=L.outputColorSpace,X.batching=L.batching,X.batchingColor=L.batchingColor,X.instancing=L.instancing,X.instancingColor=L.instancingColor,X.instancingMorph=L.instancingMorph,X.skinning=L.skinning,X.morphTargets=L.morphTargets,X.morphNormals=L.morphNormals,X.morphColors=L.morphColors,X.morphTargetsCount=L.morphTargetsCount,X.numClippingPlanes=L.numClippingPlanes,X.numIntersection=L.numClipIntersection,X.vertexAlphas=L.vertexAlphas,X.vertexTangents=L.vertexTangents,X.toneMapping=L.toneMapping}function Od(S,L,X,O,H){L.isScene!==!0&&(L=cn),De.resetTextureUnits();const me=L.fog,Se=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?L.environment:null,fe=ie===null?C.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:$e.workingColorSpace,ye=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Ae=A.get(O.envMap||Se,ye),Oe=O.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Ze=!!X.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),we=!!X.morphAttributes.position,Je=!!X.morphAttributes.normal,St=!!X.morphAttributes.color;let ht=li;O.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(ht=C.toneMapping);const ct=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Gt=ct!==void 0?ct.length:0,Te=Ie.get(O),$t=E.state.lights;if(wt===!0&&(Qt===!0||S!==ee)){const mt=S===ee&&O.id===$;J.setState(O,S,mt)}let tt=!1,Li=!1;O.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==$t.state.version||H.isBatchedMesh&&Te.batching===!1||!H.isBatchedMesh&&Te.batching===!0||H.isBatchedMesh&&Te.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Te.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Te.instancing===!1||!H.isInstancedMesh&&Te.instancing===!0||H.isSkinnedMesh&&Te.skinning===!1||!H.isSkinnedMesh&&Te.skinning===!0||H.isInstancedMesh&&Te.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Te.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Te.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Te.instancingMorph===!1&&H.morphTexture!==null||Te.envMap!==Ae||O.fog===!0&&Te.fog!==me||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==J.numPlanes||Te.numIntersection!==J.numIntersection)||Te.vertexAlphas!==Oe||Te.vertexTangents!==Ze||Te.morphTargets!==we||Te.morphNormals!==Je||Te.morphColors!==St||Te.morphTargetsCount!==Gt||Te.numLightProbeGrids!==_l(E.state.lightProbeGridArray)?tt=!0:(Te.outputColorSpace!==fe||Te.toneMapping!==ht)&&(Li=!0):(tt=!0,Te.__version=O.version);let Vt=Te.currentProgram;(tt===!0||Li===!0)&&(Vt=Li===!0?Fd(O,L,H,fe,ht):Fs(O,L,H),F&&O.isNodeMaterial&&F.onUpdateProgram(O,Vt,Te));let Er=!1,mi=!1,Pi=!1;const Qe=Vt.getUniforms(),kt=Te.uniforms;if(ge.useProgram(Vt.program)&&(Er=!0,mi=!0,Pi=!0),O.id!==$&&($=O.id,mi=!0),Er||ee!==S){ge.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Qe.setValue(U,"projectionMatrix",S.projectionMatrix),Qe.setValue(U,"viewMatrix",S.matrixWorldInverse);const Nt=Qe.map.cameraPosition;Nt!==void 0&&Nt.setValue(U,In.setFromMatrixPosition(S.matrixWorld)),dt.logarithmicDepthBuffer&&Qe.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&Qe.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),ee!==S&&(ee=S,mi=!0,Pi=!0)}if(Te.needsLights&&($t.state.sunShadowMap.length>0&&Qe.setValue(U,"sunShadowMap",$t.state.sunShadowMap,De),$t.state.directionalShadowMap.length>0&&Qe.setValue(U,"directionalShadowMap",$t.state.directionalShadowMap,De),$t.state.spotShadowMap.length>0&&Qe.setValue(U,"spotShadowMap",$t.state.spotShadowMap,De),$t.state.pointShadowMap.length>0&&Qe.setValue(U,"pointShadowMap",$t.state.pointShadowMap,De)),H.isSkinnedMesh){Qe.setOptional(U,H,"bindMatrix"),Qe.setOptional(U,H,"bindMatrixInverse");const mt=H.skeleton;mt&&(mt.boneTexture===null&&mt.computeBoneTexture(),Qe.setValue(U,"boneTexture",mt.boneTexture,De))}H.isBatchedMesh&&(Qe.setOptional(U,H,"batchingTexture"),Qe.setValue(U,"batchingTexture",H._matricesTexture,De),Qe.setOptional(U,H,"batchingIdTexture"),Qe.setValue(U,"batchingIdTexture",H._indirectTexture,De),Qe.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&Qe.setValue(U,"batchingColorTexture",H._colorsTexture,De));const gn=X.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&Q.update(H,X,Vt),(mi||Te.receiveShadow!==H.receiveShadow)&&(Te.receiveShadow=H.receiveShadow,Qe.setValue(U,"receiveShadow",H.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&L.environment!==null&&(kt.envMapIntensity.value=L.environmentIntensity),kt.dfgLUT!==void 0&&(kt.dfgLUT.value=Av()),mi){if(Qe.setValue(U,"toneMappingExposure",C.toneMappingExposure),Te.needsLights&&kd(kt,Pi),me&&O.fog===!0&&le.refreshFogUniforms(kt,me),le.refreshMaterialUniforms(kt,O,oe,ve,E.state.transmissionRenderTarget[S.id]),Te.needsLights&&Te.numLightProbeGrids>0){const mt=y;let Nt=0;for(const Qn of E.state.lightProbeGridArray)Qn.texture!==null&&(mt.textures[Nt]=Qn.texture,mt.min[Nt]=Qn.boundingBox.min,mt.max[Nt]=Qn.boundingBox.max,mt.resolution[Nt]=Qn.resolution,Nt++);for(const Qn in mt)mt[Qn].length=Nt;kt.probesSH.value=mt.textures,kt.probesMin.value=mt.min,kt.probesMax.value=mt.max,kt.probesResolution.value=mt.resolution}lo.upload(U,xl(Te),kt,De)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(lo.upload(U,xl(Te),kt,De),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&Qe.setValue(U,"center",H.center),Qe.setValue(U,"modelViewMatrix",H.modelViewMatrix),Qe.setValue(U,"normalMatrix",H.normalMatrix),Qe.setValue(U,"modelMatrix",H.matrixWorld),O.uniformsGroups!==void 0){const mt=O.uniformsGroups;for(let Nt=0,Qn=mt.length;Nt<Qn;Nt++){const Ml=mt[Nt];Ce.update(Ml,Vt),Ce.bind(Ml,Vt)}}return Vt}function kd(S,L){S.ambientLightColor.needsUpdate=L,S.lightProbe.needsUpdate=L,S.sunLights.needsUpdate=L,S.sunLightShadows.needsUpdate=L,S.directionalLights.needsUpdate=L,S.directionalLightShadows.needsUpdate=L,S.pointLights.needsUpdate=L,S.pointLightShadows.needsUpdate=L,S.spotLights.needsUpdate=L,S.spotLightShadows.needsUpdate=L,S.rectAreaLights.needsUpdate=L,S.hemisphereLights.needsUpdate=L}function Bd(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(S,L,X){const O=Ie.get(S);O.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Ie.get(S.texture).__webglTexture=L,Ie.get(S.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:X,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,L){const X=Ie.get(S);X.__webglFramebuffer=L,X.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(S,L=0,X=0){ie=S,Z=L,G=X;let O=null,H=!1,me=!1;if(S){const fe=Ie.get(S);if(fe.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(U.FRAMEBUFFER,fe.__webglFramebuffer),ne.copy(S.viewport),be.copy(S.scissor),W=S.scissorTest,ge.viewport(ne),ge.scissor(be),ge.setScissorTest(W),$=-1;return}else if(fe.__webglFramebuffer===void 0)De.setupRenderTarget(S);else if(fe.__hasExternalTextures)De.rebindTextures(S,Ie.get(S.texture).__webglTexture,Ie.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Oe=S.depthTexture;if(fe.__boundDepthTexture!==Oe){if(Oe!==null&&Ie.has(Oe)&&(S.width!==Oe.image.width||S.height!==Oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(S)}}const ye=S.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(me=!0);const Ae=Ie.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ae[L])?O=Ae[L][X]:O=Ae[L],H=!0):S.samples>0&&De.useMultisampledRTT(S)===!1?O=Ie.get(S).__webglMultisampledFramebuffer:Array.isArray(Ae)?O=Ae[X]:O=Ae,ne.copy(S.viewport),be.copy(S.scissor),W=S.scissorTest}else ne.copy(Ee).multiplyScalar(oe).floor(),be.copy(je).multiplyScalar(oe).floor(),W=at;if(X!==0&&(O=q),ge.bindFramebuffer(U.FRAMEBUFFER,O)&&ge.drawBuffers(S,O),ge.viewport(ne),ge.scissor(be),ge.setScissorTest(W),H){const fe=Ie.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+L,fe.__webglTexture,X)}else if(me){const fe=L;for(let ye=0;ye<S.textures.length;ye++){const Ae=Ie.get(S.textures[ye]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+ye,Ae.__webglTexture,X,fe)}}else if(S!==null&&X!==0){const fe=Ie.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,fe.__webglTexture,X)}$=-1};function yl(S){const L=Ie.get(S);return(L.__readFormat!==S.format||L.__readType!==S.type)&&(L.__readFormat=S.format,L.__readType=S.type,L.__formatReadable=dt.textureFormatReadable(S.format),L.__typeReadable=dt.textureTypeReadable(S.type)),L}this.readRenderTargetPixels=function(S,L,X,O,H,me,Se,fe=0){if(!(S&&S.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Ie.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Se!==void 0&&(ye=ye[Se],Array.isArray(ye)&&(ye=ye[0])),ye){ge.bindFramebuffer(U.FRAMEBUFFER,ye);try{const Ae=S.textures[fe],Oe=Ae.format,Ze=Ae.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+fe);const we=yl(Ae);if(we.__formatReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=S.width-O&&X>=0&&X<=S.height-H&&U.readPixels(L,X,O,H,ae.convert(Oe),ae.convert(Ze),me)}finally{const Ae=ie!==null?Ie.get(ie).__webglFramebuffer:null;ge.bindFramebuffer(U.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(S,L,X,O,H,me,Se,fe=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Ie.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Se!==void 0&&(ye=ye[Se],Array.isArray(ye)&&(ye=ye[0])),ye)if(L>=0&&L<=S.width-O&&X>=0&&X<=S.height-H){ge.bindFramebuffer(U.FRAMEBUFFER,ye);const Ae=S.textures[fe],Oe=Ae.format,Ze=Ae.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+fe);const we=yl(Ae);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Je=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Je),U.bufferData(U.PIXEL_PACK_BUFFER,me.byteLength,U.STREAM_READ),U.readPixels(L,X,O,H,ae.convert(Oe),ae.convert(Ze),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);const St=ie!==null?Ie.get(ie).__webglFramebuffer:null;ge.bindFramebuffer(U.FRAMEBUFFER,St);const ht=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await np(U,ht,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Je),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,me),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Je),U.deleteSync(ht),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,L=null,X=0){const O=Math.pow(2,-X),H=Math.floor(S.image.width*O),me=Math.floor(S.image.height*O),Se=L!==null?L.x:0,fe=L!==null?L.y:0;De.setTexture2D(S,0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,Se,fe,H,me),ge.unbindTexture()},this.copyTextureToTexture=function(S,L,X=null,O=null,H=0,me=0){let Se,fe,ye,Ae,Oe,Ze,we,Je,St;const ht=S.isCompressedTexture?S.mipmaps[me]:S.image;if(X!==null)Se=X.max.x-X.min.x,fe=X.max.y-X.min.y,ye=X.isBox3?X.max.z-X.min.z:1,Ae=X.min.x,Oe=X.min.y,Ze=X.isBox3?X.min.z:0;else{const Qe=Math.pow(2,-H);Se=Math.floor(ht.width*Qe),fe=Math.floor(ht.height*Qe),S.isDataArrayTexture?ye=ht.depth:S.isData3DTexture?ye=Math.floor(ht.depth*Qe):ye=1,Ae=0,Oe=0,Ze=0}O!==null?(we=O.x,Je=O.y,St=O.z):(we=0,Je=0,St=0);const ct=ae.convert(L.format),Gt=ae.convert(L.type);let Te;L.isData3DTexture?(De.setTexture3D(L,0),Te=U.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(De.setTexture2DArray(L,0),Te=U.TEXTURE_2D_ARRAY):(De.setTexture2D(L,0),Te=U.TEXTURE_2D),ge.activeTexture(U.TEXTURE0),ge.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,L.flipY),ge.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ge.pixelStorei(U.UNPACK_ALIGNMENT,L.unpackAlignment);const $t=ge.getParameter(U.UNPACK_ROW_LENGTH),tt=ge.getParameter(U.UNPACK_IMAGE_HEIGHT),Li=ge.getParameter(U.UNPACK_SKIP_PIXELS),Vt=ge.getParameter(U.UNPACK_SKIP_ROWS),Er=ge.getParameter(U.UNPACK_SKIP_IMAGES);ge.pixelStorei(U.UNPACK_ROW_LENGTH,ht.width),ge.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ht.height),ge.pixelStorei(U.UNPACK_SKIP_PIXELS,Ae),ge.pixelStorei(U.UNPACK_SKIP_ROWS,Oe),ge.pixelStorei(U.UNPACK_SKIP_IMAGES,Ze);const mi=S.isDataArrayTexture||S.isData3DTexture,Pi=L.isDataArrayTexture||L.isData3DTexture;if(S.isDepthTexture){const Qe=Ie.get(S),kt=Ie.get(L),gn=Ie.get(Qe.__renderTarget),mt=Ie.get(kt.__renderTarget);ge.bindFramebuffer(U.READ_FRAMEBUFFER,gn.__webglFramebuffer),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let Nt=0;Nt<ye;Nt++)mi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ie.get(S).__webglTexture,H,Ze+Nt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ie.get(L).__webglTexture,me,St+Nt)),U.blitFramebuffer(Ae,Oe,Ae+Se,Oe+fe,we,Je,we+Se,Je+fe,U.DEPTH_BUFFER_BIT,U.NEAREST);ge.bindFramebuffer(U.READ_FRAMEBUFFER,null),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||S.isRenderTargetTexture||Ie.has(S)){const Qe=Ie.get(S),kt=Ie.get(L);ge.bindFramebuffer(U.READ_FRAMEBUFFER,P),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,V);for(let gn=0;gn<ye;gn++)mi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Qe.__webglTexture,H,Ze+gn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Qe.__webglTexture,H),Pi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,kt.__webglTexture,me,St+gn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,kt.__webglTexture,me),H!==0?U.blitFramebuffer(Ae,Oe,Ae+Se,Oe+fe,we,Je,we+Se,Je+fe,U.COLOR_BUFFER_BIT,U.NEAREST):Pi?U.copyTexSubImage3D(Te,me,we,Je,St+gn,Ae,Oe,Se,fe):U.copyTexSubImage2D(Te,me,we,Je,Ae,Oe,Se,fe);ge.bindFramebuffer(U.READ_FRAMEBUFFER,null),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Pi?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(Te,me,we,Je,St,Se,fe,ye,ct,Gt,ht.data):L.isCompressedArrayTexture?U.compressedTexSubImage3D(Te,me,we,Je,St,Se,fe,ye,ct,ht.data):U.texSubImage3D(Te,me,we,Je,St,Se,fe,ye,ct,Gt,ht):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,me,we,Je,Se,fe,ct,Gt,ht.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,me,we,Je,ht.width,ht.height,ct,ht.data):U.texSubImage2D(U.TEXTURE_2D,me,we,Je,Se,fe,ct,Gt,ht);ge.pixelStorei(U.UNPACK_ROW_LENGTH,$t),ge.pixelStorei(U.UNPACK_IMAGE_HEIGHT,tt),ge.pixelStorei(U.UNPACK_SKIP_PIXELS,Li),ge.pixelStorei(U.UNPACK_SKIP_ROWS,Vt),ge.pixelStorei(U.UNPACK_SKIP_IMAGES,Er),me===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&U.generateMipmap(Te),ge.unbindTexture()},this.initRenderTarget=function(S){Ie.get(S).__webglFramebuffer===void 0&&De.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?De.setTextureCube(S,0):S.isData3DTexture?De.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?De.setTexture2DArray(S,0):De.setTexture2D(S,0),ge.unbindTexture()},this.resetState=function(){Z=0,G=0,ie=null,ge.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}}function Rv(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new Mt;c.morphTargetsRelative=a;let l=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in u.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==s[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(t){let h=0;const u=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=s[d].attributes.position.count}c.setIndex(u)}for(const h in r){const u=qh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);const m=qh(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}}return c}function qh(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){const h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const o=new e(r),a=new Ft(o,t,n);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const u=c/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){const _=h.getComponent(d,m);a.setComponent(d+u,m,_)}}else o.set(h.array,c);c+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function $h(s,e){if(e===Wf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===_c||e===Bu){let t=s.getIndex();if(t===null){const r=[],o=s.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===_c)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Cv(s){const e=new Map,t=new Map,n=s.clone();return bd(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function bd(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)bd(s.children[n],e.children[n],t)}class Lv extends Ds{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Uv(t)}),this.register(function(t){return new Fv(t)}),this.register(function(t){return new Ov(t)}),this.register(function(t){return new qv(t)}),this.register(function(t){return new $v(t)}),this.register(function(t){return new Kv(t)}),this.register(function(t){return new Bv(t)}),this.register(function(t){return new zv(t)}),this.register(function(t){return new Hv(t)}),this.register(function(t){return new Gv(t)}),this.register(function(t){return new Dv(t)}),this.register(function(t){return new Vv(t)}),this.register(function(t){return new kv(t)}),this.register(function(t){return new Xv(t)}),this.register(function(t){return new Wv(t)}),this.register(function(t){return new Iv(t)}),this.register(function(t){return new Kh(t,qe.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Kh(t,qe.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Yv(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=or.extractUrlBase(e);o=or.resolveURL(l,this.path)}else o=or.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new ad(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===wd){try{o[qe.KHR_BINARY_GLTF]=new Zv(e)}catch(u){i&&i(u);return}r=JSON.parse(o[qe.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new ly(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case qe.KHR_MATERIALS_UNLIT:o[u]=new Nv;break;case qe.KHR_DRACO_MESH_COMPRESSION:o[u]=new Jv(r,this.dracoLoader);break;case qe.KHR_TEXTURE_TRANSFORM:o[u]=new Qv;break;case qe.KHR_MESH_QUANTIZATION:o[u]=new jv;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function Pv(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function _t(s,e,t){const n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Iv{constructor(e){this.parser=e,this.name=qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const h=new Me(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],an);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new tl(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new hd(h),l.distance=u;break;case"spot":l=new ym(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Un(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class Nv{constructor(){this.name=qe.KHR_MATERIALS_UNLIT}getMaterialType(){return on}extendParams(e,t,n){const i=[];e.color=new Me(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],an),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Ut))}return Promise.all(i)}}class Dv{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=_t(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class Uv{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return _t(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){const n=_t(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ke(r,r)}return Promise.all(i)}}class Fv{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return _t(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){const n=_t(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}}class Ov{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){return _t(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){const n=_t(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class kv{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return _t(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){const n=_t(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}}class Bv{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_SHEEN}getMaterialType(e){return _t(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){const n=_t(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(t.sheenColor=new Me(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],an)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ut)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}}class zv{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return _t(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){const n=_t(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}}class Hv{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_VOLUME}getMaterialType(e){return _t(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){const n=_t(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Me().setRGB(r[0],r[1],r[2],an),Promise.all(i)}}class Gv{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_IOR}getMaterialType(e){return _t(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){const n=_t(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class Vv{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){return _t(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){const n=_t(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new Me().setRGB(r[0],r[1],r[2],an),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ut)),Promise.all(i)}}class Wv{constructor(e){this.parser=e,this.name=qe.EXT_MATERIALS_BUMP}getMaterialType(e){return _t(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){const n=_t(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}}class Xv{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return _t(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){const n=_t(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}}class qv{constructor(e){this.parser=e,this.name=qe.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class $v{constructor(e){this.parser=e,this.name=qe.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class Kv{constructor(e){this.parser=e,this.name=qe.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class Kh{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class Yv{constructor(e){this.name=qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==fn.TRIANGLES&&l.mode!==fn.TRIANGLE_STRIP&&l.mode!==fn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(const m of u){const _=new He,g=new D,p=new fi,v=new D(1,1,1),b=new Wp(m.geometry,m.material,d);for(let T=0;T<d;T++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,T),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,T),c.SCALE&&v.fromBufferAttribute(c.SCALE,T),b.setMatrixAt(T,_.compose(g,p,v));let y=null;for(const T in c)if(T==="_COLOR_0"){const E=c[T];b.instanceColor=new _r(E.array,E.itemSize,E.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(y===null){const x=b.geometry;y=new Mt,y.name=x.name;for(const w in x.attributes)y.setAttribute(w,x.attributes[w]);for(const w in x.morphAttributes)y.morphAttributes[w]=x.morphAttributes[w];x.index!==null&&y.setIndex(x.index),y.morphTargetsRelative=x.morphTargetsRelative;for(const w of x.groups)y.addGroup(w.start,w.count,w.materialIndex);x.boundingBox!==null&&(y.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(y.boundingSphere=x.boundingSphere.clone()),y.drawRange.start=x.drawRange.start,y.drawRange.count=x.drawRange.count,y.userData=Object.assign({},x.userData),b.geometry=y}const E=c[T];y.setAttribute(T,new _r(E.array,E.itemSize,E.normalized))}ft.prototype.copy.call(b,m),this.parser.assignFinalMaterial(b),f.push(b)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const wd="glTF",qs=12,Yh={JSON:1313821514,BIN:5130562};class Zv{constructor(e){this.name=qe.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,qs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==wd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-qs,r=new DataView(e,qs);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===Yh.JSON){const l=new Uint8Array(e,qs+o,a);this.content=n.decode(l)}else if(c===Yh.BIN){const l=qs+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Jv{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const h in o){const u=bc[h]||h.toLowerCase();a[u]=o[h]}for(const h in e.attributes){const u=bc[h]||h.toLowerCase();if(o[h]!==void 0){const d=n.accessors[e.attributes[h]],f=Ms[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const m in f.attributes){const _=f.attributes[m],g=c[m];g!==void 0&&(_.normalized=g)}u(f)},a,l,an,d)})})}}class Qv{constructor(){this.name=qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class jv{constructor(){this.name=qe.KHR_MESH_QUANTIZATION}}class Td extends Ps{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,m=e*l,_=m-l,g=-2*f+3*d,p=f-d,v=1-g,b=p-d+u;for(let y=0;y!==a;y++){const T=o[_+y+a],E=o[_+y+c]*h,x=o[m+y+a],w=o[m+y]*h;r[y]=v*T+b*E+g*x+p*w}return r}}const ey=new fi;class ty extends Td{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return ey.fromArray(r).normalize().toArray(r),r}}const fn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ms={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Zh={9728:At,9729:zt,9984:Iu,9985:so,9986:Zs,9987:Hn},Jh={33071:zn,33648:mo,10497:ws},Ma={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},bc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Mi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ny={CUBICSPLINE:void 0,LINEAR:pr,STEP:fr},Sa={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function iy(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Jn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:di})),s.DefaultMaterial}function Fi(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Un(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function sy(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){const u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){const u=e[l];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function ry(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function oy(s){let e;const t=s.extensions&&s.extensions[qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ba(t.attributes):e=s.indices+":"+ba(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+ba(s.targets[n]);return e}function ba(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function wc(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ay(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const cy=new He;class ly{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Pv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?(this.textureLoader=new xm(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new wm(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ad(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Fi(r,a,i),Un(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[qe.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(or.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Ma[i.type],a=Ms[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Ft(l,o,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=Ma[i.type],l=Ms[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let _,g;if(f&&f!==u){const p=Math.floor(d/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let b=t.cache.get(v);b||(_=new l(a,p*f,i.count*f/h),b=new Up(_,f/h),t.cache.add(v,b)),g=new Xc(b,c,d%f/h,m)}else a===null?_=new l(i.count*c):_=new l(a,d,i.count*c),g=new Ft(_,c,m);if(i.sparse!==void 0){const p=Ma.SCALAR,v=Ms[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,T=new v(o[1],b,i.sparse.count*p),E=new l(o[2],y,i.sparse.count*c);a!==null&&(g=new Ft(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let x=0,w=T.length;x<w;x++){const I=T[x];if(g.setX(I,E[x*c]),c>=2&&g.setY(I,E[x*c+1]),c>=3&&g.setZ(I,E[x*c+2]),c>=4&&g.setW(I,E[x*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Zh[d.magFilter]||zt,h.minFilter=Zh[d.minFilter]||Hn,h.wrapS=Jh[d.wrapS]||ws,h.wrapT=Jh[d.wrapT]||ws,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==At&&h.minFilter!==zt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,m){t.parse(d,f,m)})});else{if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(d){l=!0;const f=new Blob([d],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(d){return new Promise(function(f,m){let _=f;t.isImageBitmapLoader===!0&&(_=function(g){const p=new Rt(g);p.needsUpdate=!0,f(p)}),t.load(or.resolveURL(d,r.path),_,void 0,m)})})}const u=h.then(function(d){return l===!0&&a.revokeObjectURL(c),Un(d,o),d.userData.mimeType=o.mimeType||ay(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[qe.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[qe.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[qe.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new ju,Wn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Qu,Wn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Jn}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[qe.KHR_MATERIALS_UNLIT]){const u=i[qe.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new Me(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],an),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,Ut)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=pn);const h=r.alphaMode||Sa.OPAQUE;if(h===Sa.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Sa.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==on&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ke(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==on&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==on){const u=r.emissiveFactor;a.emissive=new Me().setRGB(u[0],u[1],u[2],an)}return r.emissiveTexture!==void 0&&o!==on&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ut)),Promise.all(l).then(function(){const u=new o(a);return r.name&&(u.name=r.name),Un(u,r),t.associations.set(u,{materials:e}),r.extensions&&Fi(i,u,r),u})}createUniqueName(e){const t=st.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Qh(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],h=oy(l),u=i[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[qe.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Qh(new Mt,l,t),l.mode===fn.TRIANGLE_STRIP?d=d.then(f=>$h(f,Bu)):l.mode===fn.TRIANGLE_FAN&&(d=d.then(f=>$h(f,_c))),i[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const h=o[c].material===void 0?iy(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,m=h.length;f<m;f++){const _=h[f],g=o[f];let p;const v=l[f];if(g.mode===fn.TRIANGLES||g.mode===fn.TRIANGLE_STRIP||g.mode===fn.TRIANGLE_FAN||g.mode===void 0){const b=r.isSkinnedMesh===!0,y=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");b&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=b&&y?new Hp(_,v):new Ge(_,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(g.mode===fn.LINES)p=new qp(_,v);else if(g.mode===fn.LINE_STRIP)p=new Yc(_,v);else if(g.mode===fn.LINE_LOOP)p=new $p(_,v);else if(g.mode===fn.POINTS)p=new ed(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&ry(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Un(p,r),g.extensions&&Fi(i,p,g),t.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Fi(i,u[0],r),u[0];const d=new et;r.extensions&&Fi(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Jt(Sr.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new el(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Un(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){const u=o[l];if(u){a.push(u);const d=new He;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new $c(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],m=i.samplers[f.sampler],_=f.target,g=_.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,v=i.parameters!==void 0?i.parameters[m.output]:m.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(m),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],m=u[2],_=u[3],g=u[4],p=[];for(let b=0,y=d.length;b<y;b++){const T=d[b],E=f[b],x=m[b],w=_[b],I=g[b];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();const C=n._createAnimationTracks(T,E,x,w,I);if(C)for(let N=0;N<C.length;N++)p.push(C[N])}const v=new um(r,void 0,p);return Un(v,i),v})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,cy)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){const f=h.userData.pivot,m=u[0];h.pivot=new D().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],m.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Ju:l.length>1?h=new et:l.length===1?h=l[0]:h=new ft,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Un(h,r),r.extensions&&Fi(n,h,r),r.matrix!==void 0){const u=new He;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){const u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new et;n.name&&(r.name=i.createUniqueName(n.name)),Un(r,n),n.extensions&&Fi(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++){const d=c[h];d.parent!==null?r.add(Cv(d)):r.add(d)}const l=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof Wn||d instanceof Rt)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}Mi[r.path]===Mi.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let h;switch(Mi[r.path]){case Mi.weights:h=vr;break;case Mi.rotation:h=yr;break;case Mi.translation:case Mi.scale:h=So;break;default:switch(n.itemSize){case 1:h=vr;break;case 2:case 3:default:h=So;break}break}const u=i.interpolation!==void 0?ny[i.interpolation]:pr,d=this._getArrayFromAccessor(n);for(let f=0,m=c.length;f<m;f++){const _=new h(c[f]+"."+Mi[r.path],t.array,d,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=wc(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof yr?ty:Td;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function hy(s,e,t){const n=e.attributes,i=new Cn;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new D(c[0],c[1],c[2]),new D(l[0],l[1],l[2])),a.normalized){const h=wc(Ms[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new D,c=new D;for(let l=0,h=r.length;l<h;l++){const u=r[l];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){const _=wc(Ms[d.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new Zn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Qh(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(const o in n){const a=bc[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return $e.workingColorSpace!==an&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${$e.workingColorSpace}" not supported.`),Un(s,e),hy(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?sy(s,e.targets,t):s})}const uy=new Lv,Oo=new Map,dy="./models/",jh=["mochi-cat","spooky-cats","garden-kit","workshop-kit","medieval-castle","medieval-kit","moments","gothic-kit","gothic-hall","visitors","winter-kit","winter-decor","space-kit","robots-kit","bedtime-kit","bedtime-room"];async function fy(s){for(let e=0;;e++)try{const t=await uy.loadAsync(`${dy}${s}.glb`),n=t.scene.children.map(i=>i.userData.faceMaterial).find(i=>i!==void 0);n!==void 0&&(t.userData.face=await t.parser.getDependency("material",n).catch(()=>null)),Oo.set(s,t);return}catch(t){if(e>=2)throw t}}async function py(s){let e=0;await Promise.all(jh.map(t=>fy(t).then(()=>s(++e/jh.length))))}const An=s=>Oo.get(s)??null;function Tc(s,e){let t=null;return s.traverse(n=>{!t&&(n.userData.part===e||n.name===e)&&(t=n)}),t}function Cs(s,e){return s.scene.children.find(t=>t.userData.part===e||t.name===e)??Tc(s.scene,e)}const eu=new Map;function wr(s){s.updateMatrixWorld(!0);const e=s.matrixWorld.clone().invert(),t=new Map;s.traverse(i=>{const r=i;if(!r.isMesh||!r.visible)return;const o=r.material,a=!o.transparent&&!o.map&&(o.emissiveIntensity===0||o.emissive.getHex()===0);let c=new Mt;c.setAttribute("position",r.geometry.attributes.position.clone()),c.setAttribute("normal",r.geometry.attributes.normal.clone()),r.geometry.index&&c.setIndex(r.geometry.index.clone());const l=e.clone().multiply(r.matrixWorld);c.applyMatrix4(l),c=(c.index||c.setIndex([...Array(c.attributes.position.count).keys()]),c);for(const f of["position","normal"]){const m=c.attributes[f],_=new Float32Array(m.count*3);for(let g=0;g<m.count;g++)_.set([m.getX(g),m.getY(g),m.getZ(g)],g*3);c.setAttribute(f,new Ft(_,3))}let h=o.uuid,u=o;if(a){const f=Math.round(o.roughness*4)/4,m=o.metalness>.3?.3:0,_=o.side===pn;h=`${f}|${m}|${_}`,u=eu.get(h)??new Jn({vertexColors:!0,roughness:Math.max(.3,f),metalness:m,side:_?pn:di}),eu.set(h,u);const g=r.geometry.attributes.color,p=new Float32Array(c.attributes.position.count*3);for(let v=0;v<p.length/3;v++){const b=o.vertexColors&&g;p.set([o.color.r*(b?g.getX(v):1),o.color.g*(b?g.getY(v):1),o.color.b*(b?g.getZ(v):1)],v*3)}c.setAttribute("color",new Ft(p,3))}const d=t.get(h)??{mat:u,geos:[]};d.geos.push(c),t.set(h,d)});const n=new et;for(const{mat:i,geos:r}of t.values()){const o=new Ge(r.length>1?Rv(r):r[0],i);o.castShadow=o.receiveShadow=!0,n.add(o)}return n}const tu=new Map;function yt(s,e,t,n){const i=`${s}/${e}|${t}|${n??""}`;let r=tu.get(i);if(!r){const o=Oo.get(s),a=o?Cs(o,e):null;if(!a)throw new Error(`no ${e} in ${s}.glb`);const c=a.clone(!0);n&&c.traverse(m=>{const _=m;_.isMesh&&_.material.name==="tint_accent"&&(_.material=_.material.clone(),_.material.color.set(n))}),c.position.set(0,0,0),c.updateMatrixWorld(!0);const l=new Cn().setFromObject(c),h=l.getSize(new D),u=l.getCenter(new D),d=t/Math.max(.05,h.x,h.z),f=new et;c.position.set(-u.x*d,-l.min.y*d,-u.z*d),c.scale.multiplyScalar(d),f.add(c),r=wr(f),tu.set(i,r)}return r.clone(!0)}function my(s,e){const t=Cs(Oo.get(s),e).clone(!0);return t.position.set(0,0,0),t}function gy(s){const e=Bt(s.species).look,t=Bn(s.size),n=e.form??(s.mutation==="mechanical"?"robot":void 0);return{attrs:{color:s.color,size:t.body,fluffy:e.fluffy&&s.mutation!=="mechanical",form:n,gear:e.gear,mutation:s.mutation,look:e,accessory:s.accessory},scale:t.scale}}const Ed={white:{fur:"#ffffff",furShade:"#e6e6ee",muzzle:"#ffffff",stripe:null,outline:"#5b4639",earInner:"#ffc4c8",eye:"#3a2c2a",iris:null,nose:"#ff9aa6",blush:"rgba(255,140,150,0.45)"},orange:{fur:"#f8a54f",furShade:"#e48a35",muzzle:"#ffe0b8",stripe:"#d9732a",outline:"#6b3d1f",earInner:"#ffc0a8",eye:"#3a2620",iris:null,nose:"#ff8f8a",blush:"rgba(255,110,110,0.4)"},black:{fur:"#3e3747",furShade:"#2c2633",muzzle:"#585064",stripe:null,outline:"#1c1820",earInner:"#8a6a7e",eye:"#16131a",iris:"#ffd84a",nose:"#e28aa0",blush:"rgba(255,120,160,0.28)"},grey:ds("#8b8f9d","#6f7382","#c9ccd6","#565a69","#363945","#f3b3bd"),green:ds("#9fdc8a","#7fc06c","#e2f7d6","#6aad5a","#2f5a2a","#ffc0b0"),purple:ds("#b892f2","#9b75dc","#eadcff","#8a63cc","#40295f","#ffc0e0"),pink:ds("#ffaccb","#f08db0","#ffe4ee","#e57aa2","#6a2c45","#ffd0dc"),blue:ds("#8fc4f5","#6fa7e0","#dcedff","#5f95d0","#24426a","#ffc4d0"),red:ds("#e8706a","#cc5652","#ffd6cc","#b8443f","#5a1f1d","#ffb0b0")};function ds(s,e,t,n,i,r){return{fur:s,furShade:e,muzzle:t,stripe:n,outline:i,earInner:r,eye:"#2e2224",iris:null,nose:"#ff8f9a",blush:"rgba(255,120,140,0.35)"}}const _y={antenna:["space-kit"],wings:["gothic-kit"],cloak:["gothic-kit"],fangs:["gothic-kit"],ghostTail:["gothic-kit"],robotBits:["robots-kit"],armour:["medieval-kit"],helmet:["medieval-kit"],crown:["medieval-kit"]};function xy(s){for(const e of _y[s]??[]){const t=An(e),n=t?Cs(t,`gear_${s}`):null;if(n){const i=n.clone(!0);return i.position.set(0,0,0),i}}return null}function nu(s){return s.traverse(e=>{e.userData.gear=!0,e.isMesh&&(e.castShadow=!1)}),s}function Ad(s,e){const t=new et,i=xy(s==="armour"?"armour":s);if(i){if(t.add(i),s==="wings"){const r=i.getObjectByName("wing_L"),o=i.getObjectByName("wing_R");r&&o&&(t.userData.flap=[r,o])}return nu(t)}return nu(t)}const iu=new Map;function Ht(s,e=.5,t=0,n){const i=`${s}|${e}|${t}|${n??""}`;let r=iu.get(i);return r||(r=new Jn({color:s,roughness:e,metalness:t}),n&&(r.emissive.set(n),r.emissiveIntensity=.7),iu.set(i,r)),r}function Ec(s,e){const t=new Me(s),n={h:0,s:0,l:0};return t.getHSL(n),`#${t.setHSL(n.h,n.s,Math.max(0,Math.min(1,n.l+e))).getHexString()}`}function ar(s,e=!0,t=!0){s.traverse(n=>{n.isMesh&&(n.castShadow=e,n.receiveShadow=t)})}const Ac=new Xi(1,14,10);function rl(s,e="#ffffff"){const t=new et,n=Ht(e,1,0,e==="#ffffff"?"#5b5870":void 0);for(const[i,r,o,a]of[[-.42,0,0,.3],[0,.08,0,.42],[.42,0,.04,.32],[.1,-.04,.22,.3]]){const c=new Ge(Ac,n);c.position.set(i,r,o),c.scale.set(a,a*.72,a),t.add(c)}return t.scale.setScalar(s),t}function vy(){const s=new Me("#a9def5"),e=new Me("#f3fbff"),t=new Ge(new Zi(2,2),new Kn({depthTest:!1,depthWrite:!1,uniforms:{a:{value:s},b:{value:e}},vertexShader:"varying float v; void main() { v = uv.y; gl_Position = vec4( position.xy, 1.0, 1.0 ); }",fragmentShader:`uniform vec3 a; uniform vec3 b; varying float v; void main() { gl_FragColor = vec4( mix( b, a, smoothstep( 0.05, 0.95, v ) ), 1.0 ); 
#include <colorspace_fragment>
 }`}));return t.frustumCulled=!1,t.renderOrder=-100,{mesh:t,top:s,low:e}}function Rd(s){const e=new et,t=new Ge(new Ri(.34,.42,.2,28),Ht("#ff8fae",.35));t.position.y=.1;const n=new Ge(new No(.33,.045,10,28),Ht("#ffb3c8",.35));n.rotation.x=Math.PI/2,n.position.y=.2,e.add(t,n);const i=["#c98a4a","#e0a860","#b8723a"];for(let r=0;r<16;r++){const o=r*2.4,a=.27*Math.sqrt(r/16),c=new Ge(new Jc(.075,1),Ht(i[r%3],.7));c.position.set(Math.cos(o)*a,.2+.09*(1-a/.3),Math.sin(o)*a),e.add(c)}return e.scale.setScalar(.9+s*.16),e}const su=["#e0a860","#ff9f80","#ff7f6b","#fff0c9","#b9a3ff","#5fe0d0"];function Rc(s){const e=new et,t=Ht(su[s]??su[0],.55),n=new Ge(Ac,t);n.scale.set(.16,.1,.06);const i=new Ge(new Yi(.09,.12,3),t);i.rotation.z=-Math.PI/2,i.scale.z=.5,i.position.x=-.18;const r=new Ge(Ac,Ht("#6b3d1f"));return r.scale.setScalar(.018),r.position.set(.08,.025,.055),e.add(n,i,r),e}const yy=new Ri(.12,.12,.035,18);function My(){const s=new Ge(yy,Ht("#ffc62e",.3,.15,"#a86400"));return s.rotation.x=Math.PI/2,s}let $s=null;function Sy(){if($s)return $s;const s=document.createElement("canvas");s.width=s.height=64;const e=s.getContext("2d");e.fillStyle="#fff";for(const[t,n,i,r]of[[32,42,15,12],[13,27,6,8],[25,15,6,8.5],[40,15,6,8.5],[52,27,6,8]])e.beginPath(),e.ellipse(t,n,i,r,0,0,7),e.fill();return $s=new Kp(s),$s.colorSpace=Ut,$s}const by={tulips:["garden-kit","prop_tulips",.36,.05],mushrooms:["garden-kit","prop_mushrooms",.38,.05],pumpkin:["gothic-hall","hall_pumpkins",.46,.06],candles:["gothic-kit","prop_candelabra",.4,.06]};function wy(){const s=new et,e=new Ge(new Yi(.05,.26,14),Ht("#ffd75e",.25,.2,"#b87a00"));e.position.y=.11,s.add(e);for(let t=0;t<4;t++){const n=new Ge(new No(.044-t*.0095,.009,6,16),Ht("#fff2bd",.3));n.position.y=.02+t*.05,n.rotation.set(Math.PI/2+.25,0,0),s.add(n)}return s.rotation.x=.35,s}function Ty(s,e,t,n,i){const r=[],o=s.look??{},a=(m,_,g=i)=>(m.scale.multiplyScalar(g),m.traverse(p=>p.userData.gear=!0),_.add(m),r.push(m),m),c=e.head??t;if(o.head==="horn")a(wy(),c).position.set(0,-.02*i,.09*i);else if(o.head){const[m,_,g,p]=by[o.head];a(yt(m,_,g),c).position.y=-p*i}if(s.accessory==="santaHat"){const m=yt("winter-kit","gear_santaHat",.36);a(m,c).position.y=-.06*i}else if(s.accessory==="bow"){const m=Cs(An("spooky-cats"),`vampire_${s.size}`)?.clone(!0);m&&(m.position.set(0,0,0),m.traverse(_=>{if(_.isMesh){let g=!1;for(let p=_;p;p=p.parent)(p.userData.part==="bowtie"||p.name==="bowtie")&&(g=!0);_.visible=g}}),a(m,t,1))}else s.accessory&&a(Ad(s.accessory),c);let l=0,h=null,u=0;const d=o.vehicle;d==="box"?(h=a(yt("workshop-kit","dest_box",.92,"#ff8fae"),n),l=.14):d==="cauldron"?(h=a(yt("gothic-hall","hall_cauldron",.95),n),l=.36):d==="coffin"?(h=a(yt("gothic-kit","dest_coffin",1.12),n),h.position.z=-.12*i,l=.1):d==="cloud"?(h=a(rl(.78),n),h.position.y=.3*i,l=.42,u=1):d==="balloons"&&(h=a(yt("moments","balloons",.72),c),h.position.set(0,-.04*i,-.08*i),l=.5,u=1.6);const f=[];if(o.butterflies)for(let m=0;m<3;m++)f.push(a(yt("garden-kit","butterfly",.2),n));return{objects:r,update(m,_,g){g.position.y=l*i,u&&(_.position.y+=(.06+Math.sin(m*1.7)*.05)*i,_.rotation.z+=Math.sin(m*1.3)*.05*u),f.forEach((p,v)=>{const b=m*(1.1+v*.16)+v*2.1;p.position.set(Math.cos(b)*.46*i,(.5+.1*v+Math.sin(b*2.3)*.06)*i,Math.sin(b)*.42*i),p.rotation.set(0,-b,Math.sin(m*18+v)*.35)})}}}const ru=new Map;function Ey(s,e){const t=s.body;if(!t?.isMesh)return;const n=t.geometry,i=n.boundingBox??(n.computeBoundingBox(),n.boundingBox),r=i.max.y-i.min.y,o=r*(e-1),a=i.min.y+r*.3;let c=ru.get(n.uuid);if(!c){c=n.clone();const h=c.attributes.position;for(let u=0;u<h.count;u++)h.setY(u,h.getY(u)+o*Sr.smoothstep(h.getY(u),a-r*.12,a+r*.12));c.computeBoundingSphere(),c.computeBoundingBox(),ru.set(n.uuid,c)}t.geometry=c;const l=new Set;for(const h of[s.face,s.earL,s.earR,s.pawL,s.pawR,s.att.head,s.att.face,s.att.neck]){if(!h||l.has(h)||h===t)continue;let u=h.parent;for(;u&&!l.has(u);)u=u.parent;u||(h.position.y+=o),l.add(h)}}const Cd={value:0},wa="float gl = smoothstep( 0.965, 1.0, sin( p.y * 5.0 + p.x * 4.0 - uT * 2.2 ) );",Ay={shiny:{rough:.16,code:`${wa} c = mix( c, vec3( 1.0 ), 0.12 ); glow += vec3( 0.85, 0.97, 1.0 ) * ( gl * 0.75 + rim * 0.55 );`},golden:{rough:.24,metal:.35,code:`${wa} float l = dot( c, vec3( 0.333 ) ); c = mix( vec3( 0.82, 0.34, 0.02 ), vec3( 1.0, 0.72, 0.12 ), 0.35 + 0.65 * sqrt( l ) ); glow += vec3( 0.42, 0.22, 0.01 ) * 0.7 + vec3( 1.0, 0.86, 0.4 ) * ( gl * 0.9 + rim * 0.6 );`},glowing:{code:"float b = 0.62 + 0.22 * sin( uT * 2.4 ); vec3 g = mix( c, vec3( 0.55, 1.0, 0.3 ), 0.55 ); c = g * 0.6; glow += g * b * 0.75 + vec3( 0.6, 1.0, 0.35 ) * rim * 0.9;"},frozen:{rough:.1,code:"float l = dot( c, vec3( 0.333 ) ); float fr = smoothstep( 0.25, 0.6, p.y + 0.05 * sin( p.x * 40.0 ) ); c = mix( vec3( 0.12, 0.45, 0.85 ), vec3( 0.55, 0.86, 1.0 ), 0.3 + 0.7 * l ); c = mix( c, vec3( 0.95, 0.99, 1.0 ), fr * 0.5 ); glow += vec3( 0.5, 0.85, 1.0 ) * ( rim * 0.85 + 0.06 );"},shadow:{rough:.9,code:"c = vec3( 0.018, 0.01, 0.035 ) + c * 0.02; glow += vec3( 0.42, 0.12, 0.95 ) * pow( rim, 0.8 ) * ( 0.8 + 0.25 * sin( uT * 3.0 + p.y * 9.0 ) );"},mechanical:{rough:.28,metal:.4,code:`${wa} float l = dot( c, vec3( 0.333 ) ); c = mix( c, mix( vec3( 0.2, 0.25, 0.34 ), vec3( 0.78, 0.84, 0.92 ), l ), 0.55 ); glow += vec3( 0.35, 0.85, 1.0 ) * ( gl * 0.25 + rim * 0.2 );`},ghostly:{rough:.5,opacity:.55,code:"c = mix( c, vec3( 0.78, 0.74, 1.0 ), 0.65 ); glow += vec3( 0.55, 0.5, 1.0 ) * ( 0.16 + rim * 0.95 );"},crystal:{rough:.08,opacity:.86,facets:!0,code:"vec3 k = 0.5 + 0.5 * cos( 6.283 * ( vec3( 0.0, 0.33, 0.67 ) + nn.x * 0.35 + nn.y * 0.45 + 0.75 ) ); c = mix( vec3( 0.95, 0.5, 0.98 ), k, 0.45 ); float tw = pow( max( 0.0, sin( uT * 1.7 + nn.x * 17.0 + nn.y * 23.0 ) ), 24.0 ); glow += c * 0.16 + vec3( 1.0, 0.85, 1.0 ) * ( tw * 0.9 + rim * 0.5 );"},rainbow:{rough:.35,code:"vec3 k = 0.5 + 0.5 * cos( 6.283 * ( p.y * 1.5 + p.x * 0.35 - uT * 0.28 + vec3( 0.0, 0.33, 0.67 ) ) ); k = pow( k, vec3( 1.35 ) ); c = k; glow += k * 0.26 + vec3( 1.0 ) * rim * 0.3;"},cosmic:{rough:.45,code:"float n = sin( p.x * 7.0 + uT * 0.35 ) * sin( p.y * 8.0 - uT * 0.25 ) * sin( p.z * 7.0 + 1.0 ); c = mix( vec3( 0.03, 0.015, 0.16 ), vec3( 0.36, 0.05, 0.5 ), smoothstep( -0.35, 0.55, n ) ); vec3 cell = floor( p * 26.0 ); float h = fract( sin( dot( cell, vec3( 12.99, 78.23, 37.72 ) ) ) * 43758.5 ); vec3 f = fract( p * 26.0 ) - 0.5; float st = step( 0.93, h ) * smoothstep( 0.42, 0.05, length( f ) ) * ( 0.5 + 0.5 * sin( uT * 3.0 + h * 90.0 ) ); glow += c * 0.5 + vec3( 0.85, 0.95, 1.0 ) * st * 1.6 + vec3( 0.25, 0.5, 1.0 ) * rim * 0.85;"}};function ko(s,e,t=!1){const n=Ay[e];n.rough!==void 0&&(s.roughness=n.rough),n.metal!==void 0&&(s.metalness=n.metal),e!=="glowing"&&(s.emissiveIntensity=0),t||(n.opacity!==void 0&&(s.transparent=!0,s.opacity=n.opacity),n.facets&&(s.flatShading=!0));const i=s.onBeforeCompile,r=s.customProgramCacheKey;s.onBeforeCompile=(o,a)=>{i.call(s,o,a),o.uniforms.uT=Cd,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vOnCat;`).replace("#include <project_vertex>",`vOnCat = position;
#include <project_vertex>`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vOnCat;
uniform float uT;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
                {
                    vec3 p = vOnCat;
                    vec3 nn = normalize( normal );
                    float rim = pow( 1.0 - abs( dot( nn, normalize( vViewPosition ) ) ), 2.2 );
                    vec3 c = diffuseColor.rgb;
                    vec3 glow = vec3( 0.0 );
                    ${n.code}
                    diffuseColor.rgb = c;
                    totalEmissiveRadiance += glow;
                }`)},s.customProgramCacheKey=()=>`${r.call(s)}|finish-${e}`,s.needsUpdate=!0}const Ry={body:0,ear:1,tail:2,paw:3},Cy={body:20,ear:8,tail:18,paw:6},Ly={body:9,ear:3,tail:7,paw:2},Py=`
attribute vec2 aFur; // layer height 0-1, part
uniform vec3 uFit;   // medium cat size / this cat's size
uniform float uUnit; // this cat's scale
uniform float uGrow;
uniform float uTrim;
uniform float uCape;
uniform float uPuff;
uniform float uTime;
uniform vec3 uSway;
varying vec3 vFurP;
varying vec3 vFurN;
varying float vFurH;
varying float vFurLen;
varying float vRuff;
float bump( vec3 p, vec3 c, vec3 r ) { vec3 d = ( p - c ) / r; return exp( - dot( d, d ) ); }
`,Iy=`
vec3 transformed = vec3( position );
{
    vec3 q = position * uFit;
    vec3 n = normalize( normal );
    float len;
    vec3 comb;
    vRuff = 0.0;
    if ( aFur.y < 0.5 ) {
        vec3 m = vec3( abs( q.x ), q.yz );
        len = 0.078;
        // cheeks and chest ruff: the longest fur
        len += 0.042 * bump( m, vec3( 0.27, 0.25, 0.10 ), vec3( 0.09, 0.09, 0.12 ) );
        float ruff = bump( m, vec3( 0.0, 0.14, 0.26 ), vec3( 0.15, 0.1, 0.14 ) );
        len += 0.035 * ruff;
        vRuff = smoothstep( 0.3, 0.6, ruff );
        // a tuft on the crown
        len += 0.03 * bump( m, vec3( 0.0, 0.5, 0.02 ), vec3( 0.06, 0.06, 0.07 ) );
        // keep the face, the paws and the ground line clear
        float face = smoothstep( 0.86, 1.95, length( ( m - vec3( 0.0, 0.31, 0.27 ) ) / vec3( 0.16, 0.085, 0.17 ) ) );
        len *= face;
        // short velvet between and around the ears, so they stand clear of the coat
        len *= mix( 1.0, 0.38, bump( m, vec3( 0.13, 0.44, 0.06 ), vec3( 0.12, 0.1, 0.12 ) ) );
        len *= mix( 0.12, 1.0, smoothstep( 0.6, 1.5, length( ( m - vec3( 0.15, 0.165, 0.237 ) ) / 0.075 ) ) );
        len *= mix( 0.3, 1.0, smoothstep( 0.015, 0.13, q.y ) );
        // hangs down and back; the crown sweeps back, the cheeks sweep out
        float top = smoothstep( 0.34, 0.5, q.y );
        comb = mix( vec3( 0.0, -0.75, -0.25 ), vec3( 0.0, 0.1, -0.8 ), top );
        comb += vec3( sign( q.x ) * 0.35, 0.0, 0.0 ) * bump( m, vec3( 0.27, 0.25, 0.10 ), vec3( 0.1 ) );
        len *= uTrim;
        // icons exaggerate: a pompom, its fur standing straight out
        len *= 1.0 + 1.15 * uPuff;
        comb *= 1.0 - 0.6 * uPuff;
        len *= 1.0 - 0.6 * uPuff * bump( m, vec3( 0.13, 0.46, 0.06 ), vec3( 0.13, 0.11, 0.14 ) );
        // a cape presses the fur flat on the back and sides
        len *= 1.0 - 0.8 * uCape * smoothstep( 0.25, 0.15, q.z ) * smoothstep( 0.47, 0.38, q.y );
    } else if ( aFur.y < 1.5 ) {
        len = 0.026;
        comb = vec3( 0.0, 0.5, -0.4 );
    } else if ( aFur.y < 2.5 ) {
        len = 0.1;
        comb = vec3( 0.0, 0.3, -0.5 );
    } else {
        len = 0.02;
        comb = vec3( 0.0, -0.3, 0.3 );
    }
    float h = aFur.x;
    float l = len * uUnit * uGrow;
    vec3 lean = comb * h + uSway * h * h;
    lean.x += sin( uTime * 1.7 + q.y * 14.0 + q.z * 9.0 ) * 0.07 * h * h;
    transformed += normalize( n + lean * 0.85 ) * l * h;
    vFurP = position / uUnit;
    vFurN = n;
    vFurH = h;
    vFurLen = len * uGrow;
}
`,Ny=`
uniform vec3 uBase;
uniform vec3 uStripe;
uniform vec3 uCream;
uniform vec3 uPink;
uniform float uPuff;
varying vec3 vFurP;
varying vec3 vFurN;
varying float vFurH;
varying float vFurLen;
varying float vRuff;
vec3 furHash( vec3 p ) {
    p = fract( p * vec3( 0.1031, 0.1030, 0.0973 ) );
    p += dot( p, p.yxz + 33.33 );
    return fract( ( p.xxy + p.yxx ) * p.zyx );
}
`,Dy=`
vec4 mk = texture2D( map, vMapUv );
if ( vFurLen < 0.006 || mk.b > 0.5 ) discard;
{
    float LOCK = 0.1 * ( 1.0 + 0.45 * uPuff );
    float HAIR = 0.021 * ( 1.0 + 0.5 * uPuff );
    // nearest lock: hairs gather toward its middle, so every lock ends in a soft point
    vec3 cp = vFurP / LOCK;
    vec3 ci = floor( cp - 0.5 );
    vec3 best = vec3( 0.0 );
    float bd = 9.0;
    vec3 bid = vec3( 0.0 );
    for ( int i = 0; i < 8; i ++ ) {
        vec3 c = ci + vec3( float( i & 1 ), float( ( i >> 1 ) & 1 ), float( ( i >> 2 ) & 1 ) );
        vec3 d = c + 0.5 + ( furHash( c + 71.0 ) - 0.5 ) * 0.7 - cp;
        d -= vFurN * dot( d, vFurN );
        float dd = dot( d, d );
        if ( dd < bd ) { bd = dd; best = d; bid = c; }
    }
    float tip = furHash( bid + 13.0 ).x;
    float gather = 0.62 * vFurH;
    float spread = sqrt( bd ) / ( 1.0 - gather );
    if ( spread > 0.98 - 0.25 * vFurH * tip ) discard;
    vec3 root = vFurP - best * LOCK * gather / ( 1.0 - gather );
    // one hair per cell, random height, thinner toward its tip
    vec3 hp = root / HAIR;
    vec3 hi = floor( hp );
    vec3 hr = furHash( hi );
    float tall = ( 0.6 + 0.4 * hr.x ) * ( 1.0 - 0.3 * min( 1.0, spread ) );
    float k = vFurH / tall;
    if ( k > 1.0 ) discard;
    float edge = 0.3 + 0.6 * ( 1.0 - k * k ) - length( hp - hi - 0.5 - ( hr - 0.5 ) * 0.4 );
    // soft edges: the hair's coverage becomes multisample coverage
    float soft = clamp( edge / max( fwidth( edge ), 0.0001 ) + 0.5, 0.0, 1.0 );
    if ( soft < 0.15 ) discard;
    diffuseColor.a = soft;
    vec3 fc = mix( uBase, uStripe, mk.r );
    fc = mix( fc, uCream, max( mk.g, vRuff ) );
    // darker between the locks, lighter tips, a little hair-to-hair variation
    float shade = mix( 0.7, 1.1, smoothstep( 0.0, 0.8, vFurH ) ) * ( 0.93 + 0.14 * hr.y ) * ( 1.06 - 0.16 * min( 1.0, spread ) );
    // short fur (round the face) matches the smooth body, so the face never looks like a mask
    shade = mix( 1.0, shade, smoothstep( 0.01, 0.055, vFurLen ) );
    fc = fc * shade + ( 0.012 + 0.09 * fc ) * vFurH * vFurH * smoothstep( 0.01, 0.055, vFurLen );
    diffuseColor.rgb *= fc;
}
`,Ta=new D(.31,.5,.279),ou=new Map;function au(s,e,t=!1){const n=`${s.uuid}|${e}|${t?1:0}`;let i=ou.get(n);if(i)return i;i=new bm,i.index=s.index;for(const a of["position","normal","uv"])s.attributes[a]&&i.setAttribute(a,s.attributes[a]);const r=(t?Ly:Cy)[e],o=new Float32Array(r*2);for(let a=0;a<r;a++)o[a*2]=(a+1)/r,o[a*2+1]=Ry[e];return i.setAttribute("aFur",new _r(o,2)),i.instanceCount=r,s.computeBoundingSphere(),i.boundingSphere=s.boundingSphere.clone(),i.boundingSphere.radius+=.16,ou.set(n,i),i}class Uy{constructor(e,t,n,i=null){this.meshes=[],this.u={uFit:{value:new D(1,1,1)},uUnit:{value:1},uGrow:{value:1},uTrim:{value:1},uCape:{value:0},uPuff:{value:0},uTime:{value:0},uSway:{value:new D},uBase:{value:new Me},uStripe:{value:new Me},uCream:{value:new Me},uPink:{value:new Me}},this.parts=[],this.few=!1,this.mat=new Jn({map:n,roughness:.82,alphaToCoverage:!0}),Object.assign(this.mat,{blending:yu,blendSrc:io,blendDst:Mu,blendSrcAlpha:io,blendDstAlpha:io}),this.mat.onBeforeCompile=r=>{Object.assign(r.uniforms,this.u),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
${Py}`).replace("#include <begin_vertex>",Iy),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
${Ny}`).replace("#include <map_fragment>",Dy)},this.mat.customProgramCacheKey=()=>"mochi-fluff",i&&ko(this.mat,i,!0),this.u.uUnit.value=t;for(const{mesh:r,part:o}of e){if(o==="body"){r.geometry.computeBoundingBox();const c=r.geometry.boundingBox;this.u.uFit.value.set(Ta.x/c.max.x,Ta.y/c.max.y,Ta.z/c.max.z)}const a=new Ge(au(r.geometry,o),this.mat);a.userData.gear=!0,a.castShadow=!1,r.add(a),this.meshes.push(a),this.parts.push({m:a,src:r.geometry,part:o})}}set small(e){if(e!==this.few){this.few=e;for(const t of this.parts)t.m.geometry=au(t.src,t.part,e)}}set visible(e){for(const t of this.meshes)t.visible=e}look(e,t,n,i,r=0){this.u.uBase.value.copy(e.base),this.u.uStripe.value.copy(e.stripe),this.u.uCream.value.copy(e.cream),this.u.uPink.value.copy(e.pink),this.u.uTrim.value=n,this.u.uCape.value=i?1:0,this.u.uPuff.value=r,this.mat.metalness=t.metalness*.5,this.mat.emissive.copy(t.emissive),this.mat.emissiveIntensity=t.emissiveIntensity}update(e,t,n){this.u.uTime.value=e,this.u.uGrow.value=t,this.u.uSway.value.copy(n)}dispose(){this.mat.dispose()}}const Mn={content:0,blink:1,surprised:2,offended:3,confused:4,dizzy:5,grumpy:6,sad:7,happy:8,sleepy:9},Fy={surprised:Mn.surprised,offended:Mn.offended,confused:Mn.confused,happy:Mn.happy,dazed:Mn.dizzy,grumpy:Mn.grumpy,dizzy:Mn.dizzy,sad:Mn.sad},Ld={small:.74,medium:1,large:1.3},wo=new Map;let kn=null,ho=null;const _s={};function Ks(s){return new Me(s)}function Oy(s,e,t=null){const n=`${t??""}|${s}|${e??""}|${kn?1:0}|${e==="vampire"&&An("spooky-cats")?1:0}`;let i=wo.get(n);if(i)return i;const r=Ed[s];let o=r.fur,a=r.stripe??r.furShade,c=r.muzzle,l=r.earInner,h=.66,u=0,d="#000000",f=0;if(s==="white"&&(o="#f8fbff",a="#dfe3ee",d="#eef3ff",f=.24),e==="robot")o=`#${new Me(r.fur).lerp(new Me("#d5dde8"),.22).getHexString()}`,a="#7d8aa0",c="#eef2f7",l="#7ee6ff",h=.32,u=.35,s==="white"?(o="#fbfdff",a="#a7b4c9",c="#ffffff",u=.12):s==="grey"&&(o="#969cab",a="#4d5568",c="#b9c0cd",u=.22);else if(e==="ghost"){const _=s==="black"?.1:s==="grey"?.3:.7;o=`#${new Me(r.fur).lerp(new Me("#f3f0ff"),_).getHexString()}`,a=o,c=_<.7?o:"#ffffff",l="#e8dcff",d="#cfc4ff",f=_<.2?.05:_<.7?.12:.45,h=.4}else e==="skeleton"?(o="#3b3442",a="#fff6e6",c="#fff6e6",l="#6a5a72",h=.55,f=0):e==="vampire"&&!An("spooky-cats")&&(o=`#${new Me(r.fur).lerp(new Me("#e9e2f0"),.18).getHexString()}`);i=new Jn({roughness:h,metalness:u,emissive:new Me(d),emissiveIntensity:f});const m={base:Ks(o),stripe:Ks(a),cream:Ks(c),pink:Ks(l)};if(i.userData.colors=m,kn){i.map=kn;const _={uBase:{value:m.base},uStripe:{value:m.stripe},uCream:{value:m.cream},uPink:{value:m.pink}};i.onBeforeCompile=g=>{Object.assign(g.uniforms,_),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uBase;
uniform vec3 uStripe;
uniform vec3 uCream;
uniform vec3 uPink;`).replace("#include <map_fragment>",`vec4 mk = texture2D( map, vMapUv );
                    vec3 fc = mix( uBase, uStripe, mk.r );
                    fc = mix( fc, uCream, mk.g );
                    fc = mix( fc, uPink, mk.b );
                    diffuseColor.rgb *= fc;`)},i.customProgramCacheKey=()=>"mochi-fur"}else i.color=Ks(o);return t&&ko(i,t),wo.set(n,i),i}const cu=new Map;function ky(s,e,t=null){const n=`${s}|${e}|${t??""}`;let i=cu.get(n);return i||(i=new Jn({color:s==="white"?"#f8fbff":Ed[s].fur,roughness:.6}),i.name="tint_coat",s==="white"&&(i.emissive.set("#eef3ff"),i.emissiveIntensity=e==="ghost"?.3:.24),t&&ko(i,t),cu.set(n,i)),i}const lu=new Map;function By(s,e){const t=`${s.uuid}|${e}`;let n=lu.get(t);return n||(n=s.clone(),ko(n,e),lu.set(t,n)),n}function zy(s){return An("spooky-cats")?s==="ghost"?"ghost":s==="skeleton"?"bones":"cat":"cat"}function Hy(s){const e=s?s.clone():null;e&&(e.repeat.set(1,1),e.needsUpdate=!0);const t=new Jn({map:e,transparent:!0,roughness:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),n={uTint:{value:new Me("#ffbe44")},uTintAmt:{value:0}};return t.userData.u=n,t.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uTint;
uniform float uTintAmt;`).replace("#include <map_fragment>",`#ifdef USE_MAP
                vec4 tc = texture2D( map, vMapUv );
                diffuseColor.rgb = mix( tc.rgb, uTint, uTintAmt * step( 0.01, tc.a ) * step( dot( tc.rgb, vec3( 0.333 ) ), 0.45 ) );
                diffuseColor.a *= tc.a;
                #endif`)},t.customProgramCacheKey=()=>"mochi-face",t}function hu(){if(Gy(),kn&&ho)return;const s=An("mochi-cat");s&&(s.scene.traverse(e=>{const t=e;if(!t.isMesh)return;const n=t.material;n.name==="fur"&&n.aoMap&&!kn&&(kn=n.aoMap,kn.colorSpace=ai,kn.channel=0),n.name==="face"&&n.map&&!ho&&(ho=n.map)}),wo.clear())}function Gy(){if(_s.ghost)return;const s=An("spooky-cats");s?.scene.traverse(t=>{const n=t.isMesh?t.material:null;n?.map&&(n.name==="face_ghost"?_s.ghost=n.map:n.name==="face_bones"&&(_s.skeleton=n.map))});const e=s?.userData.face;e?.map&&(_s.vampire=e.map)}class Pd{constructor(){this.small=!1,this.root=new et,this.turn=new et,this.inner=new et,this.variants=new Map,this.cur=null,this.curBody="",this.faces=new Map,this.floats=!1,this.attrsKey="",this.gearObjs=[],this.outfit=null,this.heading=0,this.blinkAt=1+Math.random()*3,this.twitchAt=2+Math.random()*4,this.twitchSide=1,this.fluffy=!1,this.grow=1,this.growV=0,this.sway=new D,this.lastPos=new D(NaN,0,0),this.seen=0,this.puff=0,this.root.add(this.turn),this.turn.add(this.inner),hu(),this.faceMat=this.faceFor(void 0)}faceFor(e){hu();const t=e&&_s[e],n=t?e:"";let i=this.faces.get(n);return i||(i=Hy(t||ho),this.faces.set(n,i)),i}build(e,t){const n=`${t}_${e}`;let i=this.variants.get(n);if(i)return i;const r=An(t==="cat"?"mochi-cat":"spooky-cats"),o=r?Cs(r,n):null;if(!o)throw new Error(`cat model ${n} is not loaded`);const a=o.clone(!0);a.position.set(0,0,0);const c=u=>Tc(a,u);i={root:a,body:c("body"),face:c("face"),earL:c("ear_L"),earR:c("ear_R"),tail:c("tail"),pawL:c("paw_FL"),pawR:c("paw_FR"),footL:c("foot_BL"),footR:c("foot_BR"),att:{head:c("att_head"),face:c("att_face"),neck:c("att_neck"),back:c("att_back"),body:c("att_body")},rest:new Map,coat:null};for(const u of[i.earL,i.earR,i.tail,i.pawL,i.pawR,i.footL,i.footR,i.body])u&&i.rest.set(u,{p:u.position.clone(),r:u.rotation.clone()});a.traverse(u=>{const d=u;d.isMesh&&(d.castShadow=!1,d.receiveShadow=!1)});const l=new Set([i.face,i.earL,i.earR,i.tail,i.pawL,i.pawR,i.footL,i.footR]),h=u=>{l.has(u)||(u.castShadow=u.isMesh===!0,u.children.forEach(h))};return h(i.body??a),this.variants.set(n,i),i}setAttrs(e){const t=`${e.mutation??""}|${e.accessory??""}|${JSON.stringify(e.look??0)}|${e.color}|${e.size}|${e.form??""}|${(e.gear??[]).join("+")}|${e.fluffy?1:0}|${An("spooky-cats")?1:0}`;if(t===this.attrsKey)return;const n=this.attrsKey==="";this.attrsKey=t;const i=zy(e.form),r=!!An("spooky-cats");this.curBody!==`${i}_${e.size}`&&(this.cur&&this.inner.remove(this.cur.root),this.cur=this.build(e.size,i),this.curBody=`${i}_${e.size}`,this.inner.add(this.cur.root)),this.floats=i==="ghost"&&!e.look?.vehicle;const o=this.cur;if(e.look?.stretch&&n){Ey(o,e.look.stretch);for(const[d,f]of o.rest)f.p.copy(d.position)}this.faceMat=this.faceFor(e.form),o.face&&(o.face.material=this.faceMat);const a=Oy(e.color,e.form,e.mutation);o.root.traverse(d=>{const f=d;if(f.isMesh&&f!==o.face&&!f.userData.gear){const m=f.material;m.name==="tint_coat"?f.material=ky(e.color,e.form,e.mutation):m.name==="fur"||f.userData.fur||Xy(m)?f.material=a:e.mutation&&m.isMeshStandardMaterial&&(f.material=By(m,e.mutation))}});const c=this.faceMat.userData.u,l=e.color==="black"||e.form==="skeleton";c.uTintAmt.value=r&&e.form&&_s[e.form]?0:e.form==="robot"||e.form==="vampire"||e.form==="ghost"||l?1:0,c.uTint.value.set(e.form==="robot"?"#6ff2ff":e.form==="vampire"?"#ff4d6d":e.form==="ghost"?"#7a6cff":"#ffbe44"),this.faceMat.emissive.set(e.form==="robot"?"#3fd8ff":"#000000"),this.faceMat.emissiveIntensity=e.form==="robot"?.9:0,(e.mutation==="shadow"||e.mutation==="cosmic")&&(c.uTintAmt.value=1,c.uTint.value.set(e.mutation==="shadow"?"#d9b8ff":"#ffffff"),this.faceMat.emissive.set(e.mutation==="shadow"?"#b06bff":"#bfe6ff"),this.faceMat.emissiveIntensity=.7);for(const d of this.gearObjs)d.parent?.remove(d);this.gearObjs=[];const h=Ld[e.size],u=(d,f)=>{const m=o.att[f]??o.root,_=Ad(d);return _.scale.multiplyScalar(h),m.add(_),this.gearObjs.push(_),_};for(const d of e.gear??[])u(d,d==="antenna"||d==="crown"?"head":d==="wings"?"back":d==="cloak"?"neck":"body"),d==="armour"&&u("helmet","head");if(e.form==="vampire"&&r){const d=Cs(An("spooky-cats"),`vampire_${e.size}`);if(d){const f=d.clone(!0);f.position.set(0,0,0),f.traverse(_=>{_.userData.gear=!0,_.isMesh&&(_.castShadow=!1)});const m=Tc(f,"bowtie");m&&e.gear?.includes("cloak")&&(m.visible=!1),o.root.add(f),this.gearObjs.push(f)}}else e.form==="vampire"&&u("fangs","face");e.form==="robot"&&u("robotBits","head"),e.form==="ghost"&&!r&&u("ghostTail","neck"),this.dressUp(e,h),e.fluffy&&!this.fluffy&&!n&&(this.grow=.1,this.growV=0),this.fluffy=!!e.fluffy&&i==="cat",this.fluffy&&!o.coat&&kn&&(o.coat=Wy(o,h,e.mutation)),o.coat&&(o.coat.visible=this.fluffy,this.fluffy&&o.coat.look(a.userData.colors,a,(e.gear??[]).includes("armour")?.4:1,(e.gear??[]).includes("cloak"),this.puff))}dressUp(e,t){if(!(this.outfit||!e.look&&!e.accessory)){this.outfit=Ty(e,this.cur.att,this.cur.root,this.inner,t);for(const n of this.outfit.objects)this.gearObjs.push(n)}}pawLayer(e){for(const t of[this.cur?.pawL,this.cur?.pawR])t?.traverse(n=>n.layers.set(e))}wear(e){e.traverse(t=>t.userData.gear=!0),this.cur?.root.add(e)}update(e,t,n){this.setAttrs(e.attrs);const i=this.cur;this.root.position.set(e.X,e.Y,e.Z);let o=(e.heading??0)-this.heading;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;this.heading+=o*Math.min(1,n*14),this.turn.rotation.set(0,this.heading,0);const a=e.breathe?Math.sin(t*2.4+e.seed)*.022:0,c=e.squash+e.belly*.12,l=e.scale*Math.max(.001,e.alpha<1?e.alpha:1);this.inner.scale.set(l*(1+c*.8-a*.5),l*(1-c+a),l*(1+c*.8-a*.5)),this.inner.position.set(0,e.bob*.055,0),i.coat&&this.fluffy&&this.ruffle(i.coat,e,t,n);const h=e.belly*.2;if(this.inner.rotation.set(h-(e.tilt??0)+(e.belly>0?Math.abs(e.rot)*.6:0),0,e.belly>0?0:-e.rot*.9),e.inBox&&(this.inner.position.y-=.06),this.floats){const b=e.inBox?.3:1;this.inner.position.y+=(.1+Math.sin(t*2.6+e.seed)*.025)*b*e.scale,this.inner.rotation.z+=Math.sin(t*1.9+e.seed*2)*.05*b,e.walk!==0&&!e.air&&(this.inner.rotation.x+=.12)}const u=b=>{if(!b)return;const y=i.rest.get(b);y&&(b.position.copy(y.p),b.rotation.copy(y.r))};for(const b of[i.earL,i.earR,i.tail,i.pawL,i.pawR,i.footL,i.footR])u(b);const d=Math.sin(e.walk),f=Math.abs(e.bob)>.001||e.walk!==0;if(e.air)i.pawL&&i.pawL.rotation.set(-1.1,0,.5),i.pawR&&i.pawR.rotation.set(-1.1,0,-.5),i.footL&&i.footL.rotation.set(.9,0,.4),i.footR&&i.footR.rotation.set(.9,0,-.4);else if(e.belly>.05){const b=e.belly;i.pawL&&i.pawL.rotation.set(-1.3*b,0,.2*b),i.pawR&&i.pawR.rotation.set(-1.3*b,0,-.2*b),i.footL&&i.footL.rotation.set(1.1*b,0,0),i.footR&&i.footR.rotation.set(1.1*b,0,0)}else f?(i.footL&&(i.footL.rotation.x=d*.6),i.footR&&(i.footR.rotation.x=-d*.6),i.pawL&&(i.pawL.rotation.x=-d*.45),i.pawR&&(i.pawR.rotation.x=d*.45),this.floats||(this.inner.rotation.z+=d*.06)):e.sleepy&&(i.pawL&&i.pawL.rotation.set(-.3,0,.3),i.pawR&&i.pawR.rotation.set(-.3,0,-.3));if(i.tail){const b=e.mood==="happy",y=b?9:f?6:2.2,T=b?.55:e.air||e.mood==="surprised"?.15:.32;i.tail.rotation.y+=Math.sin(t*y+e.seed*3)*T,(e.mood==="surprised"||e.air)&&(i.tail.rotation.x-=.5),(e.mood==="sad"||e.mood==="grumpy")&&(i.tail.rotation.x+=.35)}t>this.twitchAt&&(this.twitchAt=t+2+Math.random()*5,this.twitchSide=Math.random()<.5?1:-1);const m=e.mood==="grumpy"||e.mood==="sad"||e.mood==="offended"||e.sleepy?.45:0,_=e.mood==="surprised"?-.25:0,g=Math.max(0,Math.sin(t*18))*(Math.sin(t*.9+e.seed)>.96?.35:0);i.earL&&(i.earL.rotation.z+=m+_+(this.twitchSide>0?g:0)),i.earR&&(i.earR.rotation.z-=m+_+(this.twitchSide<0?g:0));let p=e.mood?Fy[e.mood]:Mn.content;e.sleepy?p=Mn.sleepy:e.mood||(t>this.blinkAt+.13&&(this.blinkAt=t+2.2+Math.random()*3.5),t>this.blinkAt&&(p=Mn.blink));const v=this.faceMat.map;v&&v.offset.set(p%4/4,Math.floor(p/4)/4),this.outfit?.update(t+e.seed,this.inner,i.root);for(const b of this.gearObjs){const y=b.userData.flap;if(y){const T=Math.sin(t*(e.air?26:5)+e.seed)*(e.air?.7:.18);y[0].rotation.y=.25+T,y[1].rotation.y=-.25-T}}}ruffle(e,t,n,i){const r=Math.min(.033,i);this.growV+=((1-this.grow)*190-this.growV*13)*r,this.grow=Math.max(.05,this.grow+this.growV*r);const o=new D;i>0&&!Number.isNaN(this.lastPos.x)&&o.set(this.lastPos.x-t.X,this.lastPos.y-t.Y,this.lastPos.z-t.Z).divideScalar(i),this.lastPos.set(t.X,t.Y,t.Z),o.applyAxisAngle(Vy,-this.heading).multiplyScalar(.32).clampLength(0,1.1),this.sway.lerp(o,Math.min(1,i*9)),e.small=this.small,e.update(n+t.seed,this.grow,this.sway)}dispose(){for(const e of this.variants.values())e.coat?.dispose();for(const e of this.faces.values())e.map?.dispose(),e.dispose()}}const Vy=new D(0,1,0);function Wy(s,e,t=null){const n=[],i=(r,o)=>{r&&r.isMesh&&n.push({mesh:r,part:o})};i(s.body,"body"),i(s.earL,"ear"),i(s.earR,"ear"),i(s.tail,"tail");for(const r of[s.pawL,s.pawR,s.footL,s.footR])i(r,"paw");return new Uy(n,e,kn,t)}function Xy(s){for(const e of wo.values())if(e===s)return!0;return!1}class ol{constructor(e,t){this.looks=e,this.rig=new Pd,this.x=0,this.y=0,this.z=0,this.heading=0,this.act="idle",this.since=0,this.alpha=1,this.pace=0;const n=gy(e);this.attrs=n.attrs,this.scale=n.scale,this.seed=t,this.tall=.62*Ld[n.attrs.size]*n.scale+(n.attrs.look?.vehicle?.35:0)+(n.attrs.look?.stretch?.75:0)+(n.attrs.look?.head?.2:0)}get root(){return this.rig.root}do(e,t){this.act!==e&&(this.act=e,this.since=t)}go(e,t,n,i,r=.06){const o=e-this.x,a=t-this.z,c=Math.hypot(o,a);if(c<=r)return!0;const l=Math.min(c,n*i);return this.x+=o/c*l,this.z+=a/c*l,this.heading=Math.atan2(o,a),this.pace+=l,!1}update(e,t,n={}){const i=e-this.since;let r=null,o=0,a=0,c=0,l=0,h=!1;if(this.act==="walk")c=.01+this.pace/(.3*this.scale)*Math.PI,l=Math.abs(Math.sin(c));else if(this.act==="stretch")o=i<.7?Math.sin(i/.7*Math.PI)*.26:Math.sin(Math.min(1,(i-.7)/.6)*Math.PI)*-.16,r=i>.7&&i<1.6?"happy":null;else if(this.act==="hop"||this.act==="happy"){const d=i%.55/.55;(this.act==="happy"||i<.55)&&(a=Math.sin(d*Math.PI)*.3*this.scale,o=d<.12||d>.92?.17:-.05,h=d>.2&&d<.7),r="happy"}const u=this.act==="nap";u&&(o=.12+Math.sin(e*1.5+this.seed)*.03),this.rig.update({key:"",X:this.x,Y:this.y+a,Z:this.z,heading:this.heading,attrs:this.attrs,bob:l,walk:c,mood:r,squash:o,rot:0,alpha:this.alpha,seed:this.seed,scale:this.scale,belly:0,air:h,breathe:!0,sleepy:u,...n},e,t)}get glitter(){return this.looks.mutation&&this.looks.mutation!=="shadow"?ui(this.looks.mutation).color:this.looks.mutation?"#8a5cff":null}dispose(){this.rig.root.parent?.remove(this.rig.root),this.rig.dispose()}}const uu=176,Id=new Map,uo=[],To=new Map;let Gi=null;const fo=new vc,Ea=new Jt(24,1,.1,40);function qy(){Gi=new Sd({alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),Gi.setPixelRatio(1),Gi.setSize(uu,uu),Gi.toneMapping=Co;const s=new tl("#fff2dc",2.2);s.position.set(-2,5,5),fo.add(new cd("#fff7ee","#d9b38c",2.1),s)}function Bo(s,e,t,n,i){const r=new Image;r.className=`thumb ${n}`,r.alt="",r.draggable=!1;const o=Id.get(s);if(o)r.src=o;else{const a=To.get(s);a?a.push(r):(To.set(s,[r]),uo.push({key:s,draw:e,cat:t,done:i}))}return r}function ps(s,e=""){const t=s.size==="tiny"||s.size==="small"?"s":s.size==="normal"?"m":"l";let n;return Bo(`cat|${s.species}|${s.color}|${t}|${s.mutation}|${s.accessory}`,()=>{n=new ol({...s},1.3),n.heading=.32;for(let i=0;i<24;i++)n.update(.4+i*.03,.05);return n.root},!0,e,()=>n.dispose())}function qt(s,e,t,n=""){return Bo(`prop|${s}|${e}|${t??""}`,()=>yt(s,e,1,t),!1,n)}const $y=s=>Bo(`treat|${s}`,()=>Object.assign(Rc(s),{}),!1,""),Ky=()=>Bo("bowl",()=>Rd(0),!1,"");function Yy(s=2){if(uo.length){Gi||qy();for(let e=0;e<s&&uo.length;e++){const t=uo.shift(),n=t.draw();fo.add(n),n.updateMatrixWorld(!0);const i=new Cn;n.traverseVisible(d=>{d.isMesh&&!d.geometry.isInstancedBufferGeometry&&i.expandByObject(d)});const r=i.getCenter(new D),o=i.getSize(new D),c=(Math.max(o.y*.56,o.x*.54,t.cat?.3:.1)+o.z*.12)/Math.tan(Sr.degToRad(12)),l=t.cat?.2:.42,h=t.cat?.12:.45;Ea.position.set(r.x+Math.sin(h)*Math.cos(l)*c,r.y+Math.sin(l)*c,r.z+Math.cos(h)*Math.cos(l)*c),Ea.lookAt(r),Gi.render(fo,Ea);const u=Gi.domElement.toDataURL("image/webp",.9);Id.set(t.key,u);for(const d of To.get(t.key)??[])d.src=u;To.delete(t.key),fo.remove(n),t.done?.()}}}class Zy{constructor(e,t,n){this.root=B("div","hud"),this.coins=B("b","","0"),this.rate=B("small","",""),this.purse=B("div","purse hidden",jt("coin"),B("div","purseText",this.coins,this.rate)),this.goal=B("div","goal hidden"),this.goalText=B("span",""),this.goalBar=B("i",""),this.where=B("div","where hidden"),this.actionBox=B("div","action"),this.actionKey="",this.action=null,this.nav=new Map,this.toastBox=B("div","toasts"),this.hint=B("div","hint hidden"),this.labels=new Map,this.labelBox=B("div","labels"),this.shown=0,this.target=0;const i=(o,a,c)=>{const l=lt(`tile t-${o} hidden`,()=>t(o),c,B("span","",a),B("i","dot hidden","!"));return l.setAttribute("aria-label",a),this.nav.set(o,l),l},r=lt("round gearBtn",n,jt("gear"));r.setAttribute("aria-label","Settings"),this.goal.append(this.goalText,B("div","bar",this.goalBar)),this.root.append(this.labelBox,B("div","topLeft",this.purse,this.goal),r,this.where,this.toastBox,B("div","bottom",this.hint,this.actionBox,B("div","nav",i("cats","Cats",ps({species:"moggy",color:"orange",size:"normal",mutation:null,accessory:null})),i("dex","Catdex",qt("gothic-hall","hall_books")),i("upgrades","Upgrades",qt("workshop-kit","prop_workbench"))))),e.append(this.root)}setCoins(e,t,n=!1){this.target=e,n&&(this.shown=e,this.coins.textContent=gt(e));const i=t>0?`+${gt(t)}/s`:"";this.rate.textContent!==i&&(this.rate.textContent=i)}bumpCoins(){Sn(this.purse,"bump")}showPurse(e){e&&this.purse.classList.contains("hidden")&&Sn(this.purse,"arrive"),this.purse.classList.toggle("hidden",!e)}setGoal(e){this.goal.classList.toggle("hidden",!e),e&&(this.goalText.textContent!==e.text&&(this.goalText.textContent=e.text),this.goalBar.style.width=`${Math.round(Math.min(1,e.share)*100)}%`,this.goal.classList.toggle("full",e.share>=1))}update(e){if(this.shown!==this.target){const t=this.target-this.shown;this.shown=Math.abs(t)<1?this.target:this.shown+t*Math.min(1,e*9);const n=gt(t>0?Math.floor(this.shown):Math.ceil(this.shown));this.coins.textContent!==n&&(this.coins.textContent=n)}}setAction(e,t=[]){this.action=e;const n=e?`${e.key}|${e.label}|${e.sub??""}|${e.disabled??""}|${t.map(o=>o.key).join()}`:"";if(n===this.actionKey)return;const i=e&&this.actionKey.split("|")[0]===e.key;if(this.actionKey=n,this.actionBox.replaceChildren(),this.nav.get("cats").parentElement.classList.remove("hidden"),!e)return;const r=lt(`btn act ${e.tone??"go"} ${e.disabled?"off":""}`,()=>this.press(),jt(e.icon),B("span","actText",B("b","",e.label),e.sub?B("small","",e.sub):null));i||r.classList.add("in");for(const o of t)this.actionBox.append(lt("btn side",o.act,jt(o.icon),B("small","",o.label)));this.nav.get("cats").parentElement.classList.toggle("hidden",t.length>0),this.actionBox.append(r)}press(){const e=this.actionBox.querySelector(".act");!this.action||!e||(this.action.disabled&&Sn(e,"no"),this.action.act())}get hasAction(){return!!this.action}showNav(e,t){const n=this.nav.get(e);t&&n.classList.contains("hidden")&&Sn(n,"arrive"),n.classList.toggle("hidden",!t)}dot(e,t,n=!1){const i=this.nav.get(e);i.querySelector(".dot").classList.toggle("hidden",!t),i.classList.toggle("glow",n)}cheer(e){Sn(this.nav.get(e),"arrive")}busy(e){this.root.classList.toggle("busy",e)}quiet(e){this.root.classList.toggle("quiet",e)}say(e){this.hint.classList.toggle("hidden",!e),e&&this.hint.textContent!==e&&(this.hint.textContent=e,Sn(this.hint,"in"))}enter(e){this.where.textContent=e,this.where.classList.remove("hidden"),Sn(this.where,"show")}toast(...e){for(;this.toastBox.children.length>1;)this.toastBox.firstChild.remove();const t=B("div","toast",...e);this.toastBox.append(t),setTimeout(()=>t.remove(),2600)}label(e,t,n,i=""){let r=this.labels.get(e);if(!t){r?.root.classList.add("hidden");return}r||(r={root:B("div","label"),text:""},this.labels.set(e,r),this.labelBox.append(r.root)),r.text!==n+i&&(r.text=n+i,r.root.innerHTML=n,r.root.className=`label ${i}`),r.root.classList.remove("hidden"),r.root.style.transform=`translate(${t.x.toFixed(1)}px, ${t.y.toFixed(1)}px)`}float(e,t,n,i=""){const r=B("div",`float ${i}`,B("span","",n));r.style.transform=`translate(${e}px, ${t}px)`,this.labelBox.append(r),setTimeout(()=>r.remove(),1e3)}}const Oi=52;class Jy{constructor(e,t){this.x=0,this.y=0,this.onTap=()=>{},this.onAction=()=>{},this.onBack=()=>{},this.used=!1,this.id=-1,this.sx=0,this.sy=0,this.at=0,this.far=0,this.keys=new Set,this.base=B("div","stick hidden",B("div","knob")),t.append(this.base),e.addEventListener("pointerdown",i=>{this.id===-1&&(this.id=i.pointerId,e.setPointerCapture(i.pointerId),this.sx=i.clientX,this.sy=i.clientY,this.at=performance.now(),this.far=0)}),e.addEventListener("pointermove",i=>{if(i.pointerId!==this.id)return;let r=i.clientX-this.sx,o=i.clientY-this.sy;const a=Math.hypot(r,o);this.far=Math.max(this.far,a),!(this.far<8)&&(a>Oi&&(this.sx+=r*(1-Oi/a),this.sy+=o*(1-Oi/a),r*=Oi/a,o*=Oi/a),this.x=r/Oi,this.y=o/Oi,this.used=!0,this.base.classList.remove("hidden"),this.base.style.transform=`translate(${this.sx}px, ${this.sy}px)`,this.base.firstChild.style.transform=`translate(${r}px, ${o}px)`)});const n=i=>{i.pointerId===this.id&&(i.type==="pointerup"&&this.far<8&&performance.now()-this.at<450&&this.onTap(i.clientX,i.clientY),this.release())};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),window.addEventListener("keydown",i=>{if(i.repeat||i.ctrlKey||i.metaKey||i.altKey)return;const r=i.key.toLowerCase();r===" "||r==="e"||r==="enter"?(document.activeElement instanceof HTMLButtonElement&&r!=="e"&&document.activeElement.blur(),i.preventDefault(),this.onAction()):r==="escape"?this.onBack():this.keys.add(r)}),window.addEventListener("keyup",i=>this.keys.delete(i.key.toLowerCase())),window.addEventListener("blur",()=>{this.keys.clear(),this.release()})}release(){this.id=-1,this.x=this.y=0,this.base.classList.add("hidden")}read(){const e=(...r)=>r.some(o=>this.keys.has(o))?1:0,t=e("d","arrowright")-e("a","q","arrowleft"),n=e("s","arrowdown")-e("w","z","arrowup");if(t||n){this.used=!0;const r=Math.hypot(t,n);return{x:t/r,y:n/r}}return Math.hypot(this.x,this.y)<.14?{x:0,y:0}:{x:this.x,y:this.y}}}const du=s=>[s.mutation?ui(s.mutation).name:"",Bt(s.species).name].filter(Boolean).join(" ");class Qy{constructor(e,t,n){this.game=t,this.hooks=n,this.open=null,this.tab={cats:"live",dex:"meadow",upgrades:"gear"},this.root=B("div","sheetWrap hidden"),this.sheet=B("div","sheet"),this.body=B("div","sheetBody"),this.pop=B("div","popWrap hidden"),this.popCat=null,this.queued=!1,this.root.append(this.sheet,this.pop),this.root.addEventListener("pointerdown",i=>{i.target===this.root&&this.close()}),this.pop.addEventListener("pointerdown",i=>{i.target===this.pop&&this.closePop()}),e.append(this.root),t.on(i=>{this.open&&i.type!=="found"&&this.queue()})}queue(){this.queued||(this.queued=!0,requestAnimationFrame(()=>{this.queued=!1,this.open&&this.draw(!0)}))}show(e,t){this.open=e,t&&(this.tab[e]=t),this.root.classList.remove("hidden"),this.closePop(),this.draw(!1),Sn(this.sheet,"in"),this.hooks.sound("swish"),this.hooks.onToggle(!0)}back(){return this.pop.classList.contains("hidden")?this.open?(this.close(),!0):!1:(this.closePop(),!0)}close(){this.open&&(this.open=null,this.root.classList.add("hidden"),this.closePop(),this.hooks.onToggle(!1))}closePop(){this.pop.classList.add("hidden"),this.popCat=null}popup(...e){const t=B("div","pop",lt("round popClose",()=>this.closePop(),jt("close")),...e);this.pop.replaceChildren(t),this.pop.classList.remove("hidden")}draw(e){const t=this.open;this.sheet.classList.toggle("s-settings",t==="settings");const n=e?this.body.scrollTop:0,i={cats:"Cats",dex:"Catdex",upgrades:"Upgrades",settings:"Settings"}[t],r=t==="cats"?[["live","My cats",!1],["decor","Decorations",!1]]:t==="upgrades"?[["gear","Cat finding",this.canBuy("gear")],["home","Sanctuary",this.canBuy("home")]]:t==="dex"?[...Xn.map(o=>[o.id,o.name.replace("The ",""),ms.some(a=>a.scope===o.id&&this.game.canClaim(a))]),["all","All",ms.some(o=>o.scope==="all"&&this.game.canClaim(o))]]:[];if(this.body=B("div","sheetBody"),this.sheet.replaceChildren(B("div","sheetHead",B("h1","",i),t==="settings"?null:ri(gt(this.game.state.coins),"headCoins"),lt("round",()=>{this.hooks.sound("tap"),this.close()},jt("close"))),...r.length?[B("div","tabs",...r.map(([o,a,c])=>lt(`tab ${this.tab[t]===o?"on":""}`,()=>{this.tab[t]=o,this.hooks.sound("tap"),this.draw(!1)},a,c?B("i","dot","!"):null)))]:[],this.body),t==="cats"?this.tab.cats==="decor"?this.drawDecor():this.drawCats():t==="dex"?this.drawDex(this.tab.dex):t==="upgrades"?this.drawUpgrades(this.tab.upgrades):this.drawSettings(),this.body.scrollTop=n,this.popCat!==null){const o=this.game.cat(this.popCat);o?this.catCard(o):this.closePop()}}canBuy(e){return Vi.some(t=>t.group===e&&(this.game.next(t.id)?.price??1/0)<=this.game.state.coins)}drawCats(){const e=this.game,t=e.state,n=Hi(t),i=e.sorted(),r=i.filter(c=>e.isActive(c.id)),o=i.filter(c=>!e.isActive(c.id)),a=_u(t);this.body.append(B("div","rowHead",B("h3","",`Living here ${r.length}/${n}`),ri(`+${gt(Ic(t))}/s`)),a>1?B("p","soft",`Visitors and decorations: every cat earns ×${+a.toFixed(2)}`):"",B("div","grid",...r.map(c=>this.catTile(c)),...Array.from({length:Math.max(0,n-r.length)},()=>B("div","catTile empty",jt("paw"),B("small","","Free place"))))),o.length?(e.bestIsIn()||this.body.append(lt("btn go wide",()=>{e.moveInBest(),this.hooks.sound("buy")},jt("up"),"Move in the best earners")),this.body.append(B("div","rowHead",B("h3","",`Collection ${o.length}`),B("span","soft","Safe here for as long as you like")),B("div","grid",...o.map(c=>this.catTile(c))))):this.body.append(B("p","soft","Cats without a place to live wait here, safe and sound."))}catTile(e){const t=On(Bt(e.species).rarity),n=e.mutation?ui(e.mutation):null,i=lt(`catTile r-${t.id}`,()=>{this.hooks.sound("tap"),this.catCard(e)},ps(e),n?B("i","mutTag",n.name):null,Bn(e.size).id==="giant"||e.size==="tiny"?B("i","sizeTag",Bn(e.size).name):null,B("b","",Bt(e.species).name),ri(`${gt(wn(e))}/s`));return i.style.setProperty("--r",t.color),n&&i.style.setProperty("--m",n.color),i}catCard(e){const t=this.game,n=Bt(e.species),i=On(n.rarity),r=e.mutation?ui(e.mutation):null,o=t.isActive(e.id),a=t.state.active.length>=Hi(t.state);this.popCat=e.id;const c=(f,m,_)=>B("div","line",B("span","",f),B("b","",m),B("em","",_&&_!==1?`×${_}`:"")),l=B("div","bigPic",ps(e));l.style.setProperty("--r",i.color);const h=o?lt("btn plain",()=>{t.moveOut(e.id),this.hooks.sound("tap")},"Put in collection"):a?lt("btn go",()=>this.swap(e),"Swap in"):lt("btn go",()=>{t.moveIn(e.id),this.hooks.sound("buy")},"Move in"),u=La(e),d=t.state.cats.length<=1;this.popup(l,B("div","pill",i.name),B("h2","",du(e)),B("div","kind",n.kind),B("div","lines",c(`${i.name} cat`,`${gt(i.income)}/s`),c("Size",Bn(e.size).name,Bn(e.size).income),r?c("Mutation",r.name,r.income):null,e.accessory?c("Wearing",lr(e.accessory).name,lr(e.accessory).income):null,c("Colour",Pc(e.color).name),B("div","line total",B("span","","Earns"),ri(`${gt(wn(e))}/s`))),B("div","twoBtns",d?null:lt("btn plain",()=>af(e)?this.confirmRehome(e):this.doRehome(e),"Rehome",ri(`+${gt(u)}`)),h)),this.pop.firstChild.style.setProperty("--r",i.id==="secret"?"#7d5fd6":i.color)}doRehome(e){this.closePop(),this.game.rehome(e.id),this.hooks.sound("buy")}confirmRehome(e){this.hooks.sound("deny"),this.popCat=null;const t=On(Bt(e.species).rarity);this.popup(B("div","bigPic",ps(e)),B("h2","",`Say goodbye to ${du(e)}?`),B("p","",`This ${t.name.toLowerCase()} ${e.size==="giant"?"giant ":""}cat leaves for good. You can't get this one back.`),B("div","twoBtns",lt("btn plain",()=>this.doRehome(e),"Rehome",ri(`+${gt(La(e))}`)),lt("btn go",()=>this.catCard(e),"Keep it")))}swap(e){this.hooks.sound("tap"),this.popCat=null;const t=this.game.sorted().filter(n=>this.game.isActive(n.id)).reverse();this.popup(B("h2","","Who makes room?"),B("p","soft","That cat waits safely in your collection."),B("div","grid small",...t.map(n=>{const i=this.catTile(n),r=lt(i.className,()=>{this.game.moveOut(n.id),this.game.moveIn(e.id),this.hooks.sound("buy"),this.closePop()},...i.childNodes);return r.style.cssText=i.style.cssText,r})))}drawDecor(){const e=this.game,t=e.state.placed.length;this.body.append(B("div","rowHead",B("h3","",`Standing ${t}/${po}`),B("span","soft",`Each one: all cats earn +${Math.round(pu*100)}%`)));const n=tr.filter(o=>(e.state.decor[o.id]??0)>0),i=(o,...a)=>B("div","decorTile",qt(o.file,o.part,o.tint),B("b","",o.name),...a);n.length&&this.body.append(B("div","grid",...n.map(o=>{const a=e.spare(o.id),c=e.state.placed.filter(l=>l.decor===o.id);return i(o,B("small","",a?`${a} to place`:"All placed"),a?lt("btn go mini",()=>t>=po?this.hooks.sound("deny"):this.hooks.placeDecor(o.id),"Place"):lt("btn plain mini",()=>this.hooks.moveDecor(c[c.length-1]),"Move"))}))),this.body.append(B("div","rowHead",B("h3","","Shop")),B("div","grid",...tr.filter(o=>o.price).map(o=>{const a=e.state.coins>=o.price;return i(o,lt(`btn mini ${a?"gold":"off"}`,()=>this.hooks.sound(e.buyDecor(o.id)?"buy":"deny"),ri(gt(o.price))))})));const r=tr.filter(o=>!o.price&&!e.state.decor[o.id]);r.length&&this.body.append(B("div","rowHead",B("h3","","Catdex prizes")),B("div","grid",...r.map(o=>{const a=ms.find(l=>l.decor===o.id),c=i(o,B("small","",`Find ${a.need} ${a.scope==="all"?"cats":`${en(a.scope).name.replace("The ","").toLowerCase()} cats`}`));return c.classList.add("locked"),c})))}drawDex(e){const t=this.game,n=e==="all"?qi:mu(e),i=t.foundIn(e),r=B("i","");r.style.width=`${i/n.length*100}%`,this.body.append(B("div","rowHead",B("h3","",e==="all"?"Whole collection":en(e).name),B("b","count",`${i}/${n.length}`)),B("div","bar big",r)),e!=="all"&&!t.isOpen(e)&&this.body.append(B("p","soft",`Opens for ${gt(en(e).price)} coins, at the gate in your sanctuary.`)),this.body.append(B("div","rewards",...ms.filter(o=>o.scope===e).map(o=>{const a=t.state.claimed.includes(o.id),c=t.canClaim(o),l=o.decor?cr(o.decor):null,h=[B("small","",`${o.need} cats`),l?qt(l.file,l.part,l.tint):jt("coin","huge"),B("b","",o.coins?gt(o.coins):""),a?jt("check","tick"):null];return c?lt("reward can",()=>{t.claim(o.id),this.hooks.sound("claim")},...h,B("span","claim","Take it!")):B("div",`reward ${a?"got":""}`,...h)}))),this.body.append(B("div","grid",...n.map(o=>this.dexTile(o))))}dexTile(e){const t=this.game.state.dex[e.id],n=On(e.rarity),i=ps({species:e.id,color:t?.colors[0]??e.colors[0],size:"normal",mutation:null,accessory:null},t?"":"shadow"),r=this.game.state.unseen.includes(e.id),o=lt(`catTile dex r-${n.id} ${t?"":"unknown"}`,()=>{this.hooks.sound("tap"),this.dexCard(e)},i,r?B("i","newTag","New!"):null,B("b","",t?e.name:"???"),B("small","rar",n.name));return o.style.setProperty("--r",n.color),o}dexCard(e){const t=this.game.state.dex[e.id],n=On(e.rarity);this.game.seeSpecies(e.id);const i=B("div","bigPic",ps({species:e.id,color:t?.colors[0]??e.colors[0],size:"normal",mutation:null,accessory:null},t?"":"shadow"));i.style.setProperty("--r",n.color);const r=(o,a,c)=>B("div","dexRow",B("span","",o,B("b","",` ${c.length}/${a.length}`)),B("div","chips",...a.map(l=>{const h=c.includes(l.id),u=B("span",`chip ${h?"has":""}`,l.swatch?B("i","swatch"):null,h||l.swatch?l.name:"?");return l.swatch&&(u.firstChild.style.background=l.swatch),h&&l.color&&u.style.setProperty("--c",l.color),u})));this.popup(i,B("div","pill",n.name),B("h2","",t?e.name:"???"),B("div","kind",t?e.kind:`Hides in ${en(e.env).name.replace("The","the")}`),...t?[B("p","quote",e.note),B("p","soft",`Lives in ${en(e.env).name.replace("The","the")} · found ${t.found} ${t.found===1?"time":"times"}`),r("Colours",Mr.filter(o=>e.colors.includes(o.id)),t.colors),r("Sizes",Gn,t.sizes),r("Mutations",Ls,t.mutations)]:[]),this.pop.firstChild.style.setProperty("--r",n.id==="secret"?"#7d5fd6":n.color)}drawUpgrades(e){this.body.append(B("div","upgrades",...Vi.filter(t=>t.group===e).map(t=>this.upgradeRow(t))))}picFor(e,t){switch(e){case"treats":return $y(t);case"toy":return qt("visitors","v_mouse");case"catnip":return qt("workshop-kit","prop_plant");case"bowl":return Ky();case"room":return[()=>qt("workshop-kit","dest_box","#ff8fae"),()=>qt("garden-kit","dest_basket","#8ec5ff"),()=>qt("bedtime-kit","dest_bed","#9be29b"),()=>qt("medieval-kit","prop_tent"),()=>qt("medieval-kit","dest_cushion","#ffd36b"),()=>qt("bedtime-kit","prop_toybox"),()=>qt("medieval-castle","castle_mini")][t]();case"visitors":return qt("visitors",["v_mouse","v_mouse","v_sheep","v_bat","v_dragon","v_rocket"][t]);case"well":return qt("medieval-castle","scn_well");case"spots":return qt("garden-kit","prop_bush")}}upgradeRow(e){const t=this.game,n=t.state.levels[e.id],i=e.steps[n],r=t.next(e.id),o=!!r&&t.state.coins>=r.price,a=B("div","pips",...e.steps.slice(1).map((c,l)=>B("i",l<n?"on":"")));return B("div",`upgrade ${r?"":"max"}`,B("div","upPic",this.picFor(e.id,Math.min(n+1,e.steps.length-1))),B("div","upText",B("small","",e.title),B("b","",r?r.name:i.name),B("span","effect",r?e.effect(r.value):e.effect(i.value)),r?B("span","soft",`Now: ${e.effect(i.value).replace(/^[^:]*: /,"").replace(/ of coins.*| cats can.*| hiding.*/,"").replace("Cats earn the ","")}`):null,a),r?lt(`btn buy ${o?"gold":"off"}`,()=>this.hooks.sound(t.upgrade(e.id)?"buy":"deny"),ri(gt(r.price))):B("div","maxed",jt("check")))}drawSettings(){const e=lt("btn plain wide",()=>{const n=this.hooks.toggleSound();e.textContent=n?"Sound: off":"Sound: on"},this.game.state.muted?"Sound: off":"Sound: on"),t=B("img","logo");t.src="./ui/logo-on-light.png",t.alt="Sauce Games",this.body.append(e,lt("btn plain wide",()=>{this.popup(B("h2","","Start over?"),B("p","","All cats, coins and upgrades are erased. This can not be undone."),B("div","twoBtns",lt("btn plain",()=>{this.closePop(),this.close(),this.hooks.resetGame()},"Erase it all"),lt("btn go",()=>this.closePop(),"Keep playing")))},"Start over"),B("div","credits",B("div","by","Designed by ",B("b","","Alykia")),B("p","soft","Cats, places, songs and sounds from Purrcel Post. Meows from freesound.org (CC0): Luke100000, Vrymaa, KVV_Audio. Made with three.js."),t))}}class jy{constructor(e){this.root=B("div","reveal hidden"),this.hold=0,this.ready=.5,this.onTap=()=>{},e.append(this.root),this.root.addEventListener("pointerdown",()=>this.onTap())}show(e,t){const n=Bt(e.cat.species),i=On(n.rarity),r=Rn(n.rarity),o=e.cat.mutation?ui(e.cat.mutation):null,a=Bn(e.cat.size),c=i.hold===0||!!o||e.cat.size==="giant";this.hold=c?0:i.hold+(e.isNew?.8:0),this.ready=r>=4?1.3:.55;const l=B("h2","catName");if(a.id!=="normal"&&a.id!=="small"&&l.append(B("span","wSize",a.name)," "),o){const m=B("span",`wMut m-${o.id}`,o.name);m.style.setProperty("--c",o.color),l.append(m," ")}l.append(B("span","",n.name));const h=(m,_,g="")=>B("div",`fact ${g}`,B("small","",m),B("b","",_)),u=B("div","facts",h("Size",a.name),h("Colour",Pc(e.cat.color).name));o&&u.append(h("Mutation",`${o.name} ×${o.income}`,e.newMutation?"fresh":"")),e.cat.accessory&&u.append(h("Wearing",lr(e.cat.accessory).name));const d=gu[t],f=[B("div","rarityLine",B("span","rarity",i.name),e.isNew?B("span","newTag","New!"):null),l,B("div","kind",n.kind),u,B("div","pay",B("span","perSec",jt("coin"),`+${gt(e.income)}/s`),B("span","bonus",jt("coin"),`+${gt(e.coins)}`,B("small","",e.isNew?"first find":"found"))),e.settled?null:B("div","note","Sanctuary full: safe in your collection"),c?lt("btn big go",()=>this.onTap(),r>=3?"Wow! Come home!":"Come home!"):null,d>1&&r>=2?B("div","note luck",`Your timing made rare cats ${d}× as likely`):null];this.root.replaceChildren(...f.filter(m=>!!m)),this.root.style.setProperty("--r",i.id==="secret"?"#b79bff":i.color),this.root.dataset.rarity=i.id,this.root.classList.remove("hidden","out"),Sn(this.root,"in")}canClose(e){return e>this.ready}done(e){return this.hold>0&&e>this.hold}hide(){this.root.classList.add("out"),setTimeout(()=>this.root.classList.contains("out")&&this.root.classList.add("hidden"),220)}}const js=74,er="http://www.w3.org/2000/svg";function eo(s,e,t,n,i=""){const r=document.createElementNS(er,"path"),o=a=>`${100+js*Math.sin(a*6.2832)} ${100-js*Math.cos(a*6.2832)}`;return r.setAttribute("d",`M ${o(s)} A ${js} ${js} 0 ${e-s>.5?1:0} 1 ${o(e)}`),r.setAttribute("stroke",t),r.setAttribute("stroke-width",String(n)),r.setAttribute("fill","none"),r.setAttribute("stroke-linecap","round"),i&&r.setAttribute("class",i),r}class eM{constructor(e){this.root=B("div","ring hidden"),this.svg=document.createElementNS(er,"svg"),this.zone=document.createElementNS(er,"g"),this.hand=document.createElementNS(er,"g"),this.word=B("div","shout"),this.tip=B("div","ringTip","Tap on the gold!"),this.u=0,this.mid=0,this.lap=oi.lap,this.good=oi.good,this.perfect=oi.perfect,this.svg.setAttribute("viewBox","0 0 200 200"),this.svg.append(eo(0,.9999,"rgba(74, 40, 18, 0.62)",26),eo(0,.9999,"rgba(255, 250, 243, 0.32)",17),this.zone,this.hand);const t=document.createElementNS(er,"circle");t.setAttribute("cx","100"),t.setAttribute("cy",String(100-js)),t.setAttribute("r","15"),t.setAttribute("class","marker"),this.hand.append(t),this.root.append(this.svg,this.word,this.tip),e.append(this.root)}open(e){const t=e<2?1.5:e<5?1.2:1;this.lap=oi.lap*(t>1.3?1.25:1),this.good=oi.good*t,this.perfect=oi.perfect*t,this.u=0,this.mid=e===0?.55:.45+Math.random()*.4,this.zone.replaceChildren(eo(this.mid-this.good/2,this.mid+this.good/2,"#6fdc7f",17),eo(this.mid-this.perfect/2,this.mid+this.perfect/2,"#ffd23f",21,"gold")),this.tip.classList.toggle("hidden",e>=3),this.svg.classList.remove("gone"),this.word.textContent="",this.root.classList.remove("hidden"),Sn(this.root,"in")}place(e,t){this.root.style.transform=`translate(${e.toFixed(1)}px, ${t.toFixed(1)}px)`}update(e){return this.u+=e/this.lap,this.hand.setAttribute("transform",`rotate(${(this.u%1*360).toFixed(1)} 100 100)`),this.u}judge(){const e=Math.abs(this.u%1-this.mid);return e<=this.perfect/2+.012?"perfect":e<=this.good/2+.012?"good":"miss"}result(e){this.svg.classList.add("gone"),this.tip.classList.add("hidden"),e==="perfect"?this.shout("Purrfect!","#ffd23f",2):e==="good"?this.shout("Nice!","#8ef09c",1):this.shout("Here it comes!","#ffffff",0)}shout(e,t,n){this.word.textContent=e,this.word.style.color=t,this.word.style.fontSize=`${30+n*4}px`,Sn(this.word,"pop")}close(){this.root.classList.add("hidden")}}const Bi=1,tM=`
uniform vec3 color; uniform vec2 mid; uniform float aspect; uniform float dark; uniform float rays; uniform float t; uniform float ring;
varying vec2 v;
void main() {
    vec2 q = ( v - mid ) * vec2( aspect, 1.0 );
    float d = length( q );
    float a = atan( q.y, q.x );
    float beam = smoothstep( 0.1, 0.9, sin( a * 9.0 + t * 0.5 ) * 0.5 + 0.5 ) * 0.65 + smoothstep( 0.35, 1.0, sin( a * 5.0 - t * 0.3 ) * 0.5 + 0.5 ) * 0.45;
    float glow = exp( - d * 3.6 );
    float halo = exp( - pow( ( d - 0.36 ) * 13.0, 2.0 ) ) * 0.35;
    float wave = ring > 0.0 ? exp( - pow( ( d - ring * 2.2 ) * 9.0, 2.0 ) ) * ( 1.0 - ring ) : 0.0;
    vec3 night = mix( vec3( 0.045, 0.03, 0.085 ), color * 0.16, 0.55 );
    vec3 c = night + color * rays * ( beam * exp( - d * 2.0 ) * 0.8 + glow * 0.8 + halo ) + vec3( 1.0 ) * ( wave * 0.8 + rays * exp( - d * 5.0 ) * 0.4 );
    gl_FragColor = vec4( c, clamp( dark + ( rays * glow + wave ) * step( 0.01, dark + ring ) * 0.6, 0.0, 1.0 ) );
    #include <colorspace_fragment>
}`,vt=.3,fu=30,Aa=Sr.degToRad(43);class nM{constructor(e){this.scene=new vc,this.camera=new Jt(fu,1,1,90),this.hemi=new cd("#fff","#888",1.9),this.sun=new tl("#fff",2.2),this.sky=vy(),this.at={x:0,y:0,z:0,zoom:1,elev:Aa,lift:0},this.shot={x:0,y:0,z:0,zoom:1},this.speed=6,this.light=null,this.c=new Me,this.shake=0,this.slow=16,this.veil={dark:0,rays:0,color:"#ffffff",ring:0,x:0,y:0,z:0},this.veilScene=new vc,this.veilU={color:{value:new Me},mid:{value:new ke},aspect:{value:1},dark:{value:0},rays:{value:0},t:{value:0},ring:{value:0}},this.w=1,this.h=1,this.v=new D,this.renderer=new Sd({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),this.renderer.toneMapping=Co,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=nr,this.sun.castShadow=!0,this.sun.shadow.mapSize.set(1024,1024);const t=this.sun.shadow.camera;t.left=t.bottom=-8,t.right=t.top=8,t.near=1,t.far=40,this.sun.shadow.bias=-8e-4,this.sun.shadow.normalBias=.025,this.renderer.autoClear=!1,this.renderer.info.autoReset=!1;for(const i of[this.hemi,this.sun])i.layers.enable(Bi);const n=new Ge(new Zi(2,2),new Kn({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:this.veilU,vertexShader:"varying vec2 v; void main() { v = position.xy; gl_Position = vec4( position.xy, 0.0, 1.0 ); }",fragmentShader:tM}));n.frustumCulled=!1,this.veilScene.add(n),this.scene.add(this.sky.mesh,this.hemi,this.sun,this.sun.target)}resize(e,t){this.w=e,this.h=t,this.renderer.setSize(e,t,!1),this.camera.aspect=e/t}look(e,t=6,n=!1){this.shot=e,this.speed=t,n&&Object.assign(this.at,{elev:Aa,lift:0},e)}bump(e){this.shake=Math.max(this.shake,e)}mood(e,t,n=!1){const i=n||!this.light?1:1-Math.exp(-t*2.2);this.light=e;const r=(o,a)=>o.lerp(this.c.set(a),i);r(this.sky.top,e.sky),r(this.sky.low,e.fog),r(this.hemi.color,e.hemi),r(this.hemi.groundColor,e.ground),r(this.sun.color,e.sun),this.hemi.intensity+=(e.hemiPower-this.hemi.intensity)*i,this.sun.intensity+=(e.sunPower-this.sun.intensity)*i}distance(){const e=Math.tan(Sr.degToRad(fu/2));return Math.max(3.35/(e*this.camera.aspect),4.3/e)}render(e){const t=this.at,n=this.shot,i=1-Math.exp(-e*this.speed);t.x+=(n.x-t.x)*i,t.y+=(n.y-t.y)*i,t.z+=(n.z-t.z)*i,t.zoom+=(n.zoom-t.zoom)*i,t.elev+=((n.elev??Aa)-t.elev)*i,t.lift+=((n.lift??0)-t.lift)*i;const r=this.distance()*t.zoom,o=this.camera,a=Math.cos(t.elev)*r;o.position.set(t.x+Math.sin(vt)*a,t.y+Math.sin(t.elev)*r,t.z+Math.cos(vt)*a),this.shake>.001&&(o.position.x+=(Math.random()-.5)*this.shake,o.position.y+=(Math.random()-.5)*this.shake,this.shake*=Math.exp(-e*7)),o.lookAt(t.x,t.y,t.z);const c=this.w>this.h;o.setViewOffset(this.w,this.h,c?t.lift*this.w:0,c?0:t.lift*this.h,this.w,this.h),o.near=Math.max(.5,r-14),o.far=r+50,o.updateProjectionMatrix(),this.sun.target.position.set(t.x,0,t.z),this.sun.position.set(t.x-5,13,t.z+7),this.renderer.info.reset(),this.renderer.clear(),this.renderer.render(this.scene,o);const l=this.veil;if(l.dark>.005||l.ring>0){const h=this.veilU,u=this.v.set(l.x,l.y,l.z).project(o);h.mid.value.set(u.x,u.y),h.aspect.value=this.camera.aspect,h.color.value.set(l.color),h.dark.value=l.dark,h.rays.value=l.rays,h.ring.value=l.ring,h.t.value+=e,this.renderer.render(this.veilScene,o),this.renderer.clearDepth(),this.renderer.shadowMap.autoUpdate=!1,o.layers.set(Bi),this.renderer.render(this.scene,o),o.layers.set(0),this.renderer.shadowMap.autoUpdate=!0}if(this.slow+=(e*1e3-this.slow)*.03,this.slow>26){const h=this.renderer.getPixelRatio();h>1&&(this.renderer.setPixelRatio(Math.max(1,h-.35)),this.renderer.setSize(this.w,this.h,!1)),this.slow=16}}toScreen(e,t,n,i=60){const r=this.v.set(e,t,n).project(this.camera),o=(r.x+1)/2*this.w,a=(1-r.y)/2*this.h;return r.z<1&&o>-i&&o<this.w+i&&a>-i&&a<this.h+i?{x:o,y:a}:null}}const iM=.46,sM=.62;class rM{constructor(e,t,n,i,r,o){this.world=e,this.stage=t,this.game=n,this.sfx=i,this.ring=r,this.card=o,this.step="off",this.t=0,this.spot=null,this.find=null,this.cat=null,this.marks=new Set,this.from=new D,this.to={x:0,z:0},this.climbed=-1,this.timing="miss",this.laps=0,this.closing=!1,this.onDone=()=>{}}get busy(){return this.step!=="off"}go(e){this.step=e,this.t=0,this.marks.clear()}once(e,t){this.marks.has(e)||(this.marks.add(e),t())}start(e){if(this.busy)return;this.spot=e;const t=this.world.player,n=t.x-e.x,i=t.z-e.z,r=n*Math.sin(vt)+i*Math.cos(vt),o=n*Math.cos(vt)-i*Math.sin(vt),a=e.solid+.72;if(r>-.2&&Math.abs(o)<a){const c=o>.15?a:-a;t.nudgeX=e.x+Math.sin(vt)*.35+Math.cos(vt)*c-t.x,t.nudgeZ=e.z+Math.cos(vt)*.35-Math.sin(vt)*c-t.z}t.heading=Math.atan2(e.x-t.x-t.nudgeX,e.z-t.z-t.nudgeZ),t.moving=!1,this.from.set(t.x,.65,t.z),this.closing=!1,this.go("throw"),this.sfx.pick()}tap(){this.step==="ring"&&this.t>.18?this.resolve(this.ring.judge()):this.step==="show"&&this.card.canClose(this.t)?this.close():this.step==="climb"&&this.game.state.finds>6&&this.climbed>0&&(this.t+=.2)}resolve(e){const t=this.spot;this.timing=e,this.find=this.game.find(t.env,e),this.ring.result(e),e==="miss"?this.sfx.mrrp(1):(this.sfx.ding(e==="perfect"),this.world.fx.burst(t.x,.7,t.z,{n:e==="perfect"?22:10,color:["#ffd23f","#ffffff"],up:3,out:2,size:.24})),this.climbed=-1,this.go("climb")}update(e,t){if(this.step==="off")return;this.t+=t;const{t:n,world:i,stage:r}=this,o=this.spot,a=this.game.speed(),c=r.veil;c.ring>0&&(c.ring=c.ring+t*1.5>=1?0:c.ring+t*1.5);const l=i.treat;if(this.step==="throw"){r.look({x:o.x,y:.4,z:o.z,zoom:.72},4);const p=Math.min(1,n/.38),v=o.x+Math.sin(vt)*(o.solid+.32),b=o.z+Math.cos(vt)*(o.solid+.32);l.visible=!0,l.position.set(this.from.x+(v-this.from.x)*p,.65*(1-p)+.1+Math.sin(p*Math.PI)*.8,this.from.z+(b-this.from.z)*p),l.rotation.set(0,.3,p*7),p>=1&&(l.rotation.set(0,.5,0),this.sfx.land(),i.fx.burst(v,.1,b,{n:6,color:"#ffffff",out:1,up:.8,size:.16}),i.paws.lay(o.x,o.z,vt+Math.PI+(o.x>i.player.x?-.9:.9),i.place.id==="manor"?"#e8d9ff":"#8a5a34"),this.go("lure"));return}if(this.step==="lure"){const p=(this.game.state.finds===0?1.1:oi.lure)/a,v=n/p;i.paws.show(v*1.5),o.stir=v<.25?0:v<.45?.55:v<.55?.1:.8,v>.25&&this.once("rustle",()=>this.rustle(o)),v>.5&&this.once("eyes",()=>this.sfx.pop(0,"blip")),o.eyesOpen=Math.max(0,Math.min(1,(v-.48)*8)),v>.7&&this.once("meow",()=>this.sfx.meow(1,"happy")),v>=1&&(this.laps=0,this.ring.open(this.game.state.finds),this.go("ring"));return}if(this.step==="ring"){o.stir=.35;const p=r.toScreen(o.x,.45,o.z,400);p&&this.ring.place(p.x,p.y),this.laps=this.ring.update(t),this.laps>=oi.laps&&this.resolve("miss");return}const h=this.find,u=Bt(h.cat.species),d=On(u.rarity),f=Rn(u.rarity)>=Rn("rare"),m=f||!!h.cat.mutation;if(this.step==="climb"){const p=Math.floor((n-.22)/iM);if(o.stir=Math.min(1.5,.6+Math.max(0,p)*.22),p>this.climbed&&p<=d.buildUp&&n>.22){this.climbed=p;const y=Ss[p];i.glow.position.set(o.x,1,o.z),i.glow.color.set(y.color),i.glow.intensity=5+p*5,c.color=y.id==="secret"?"#8a5cff":y.color,p>=2&&(c.ring=.01),i.fx.burst(o.x,.6,o.z,{n:8+p*7,color:[y.id==="secret"?"#8a5cff":y.color,"#ffffff",...o.bits],up:2.4+p*.4,out:1.4+p*.3,size:.2+p*.02}),p>0?(this.ring.shout(`${y.name}!`,y.id==="secret"?"#c9a8ff":y.color,p),this.sfx.revealPop(p*2),r.bump(.03+p*.025)):this.rustle(o)}const v=r.toScreen(o.x,.45,o.z,400);v&&this.ring.place(v.x,v.y),c.x=o.x,c.y=.5,c.z=o.z;const b=this.climbed>=2?.55+this.climbed*.06:0;c.dark+=(b-c.dark)*Math.min(1,t*8),c.rays+=((this.climbed>=2?.7:0)-c.rays)*Math.min(1,t*6),o.root.traverse(y=>this.climbed>=2?y.layers.enable(Bi):y.layers.disable(Bi)),r.look({x:o.x,y:.45,z:o.z,zoom:.66-Math.max(0,this.climbed)*.03},4),(p>d.buildUp||d.buildUp===0&&n>.45)&&this.release(o,h,e);return}const _=this.cat;if(this.step==="jump"){const p=Math.min(1,n/sM);_.x=o.x+(this.to.x-o.x)*p,_.z=o.z+(this.to.z-o.z)*p,_.y=Math.sin(p*Math.PI)*1.15,_.alpha=Math.min(1,p*4),_.heading=.3+(1-p)*6.28,_.update(e,t,{mood:"surprised",air:p<.9}),p>=1&&(_.y=0,_.do("happy",e),this.land(h,m,d.color),this.go("show"))}else{_.act==="happy"&&n>1.1&&_.do("idle",e),_.heading=.3+Math.sin(n*.9)*.35,_.update(e,t,n>1.1&&Math.sin(n*1.7)>.86?{mood:"happy"}:{});const p=_.glitter;p&&Math.random()<t*9&&i.fx.burst(_.x,_.tall*.5,_.z,{n:1,color:[p,"#ffffff"],up:.7,out:.5,size:.2,gravity:0,life:1.1,spread:.4}),!this.closing&&this.card.done(n)&&this.close()}const g=this.closing?0:f?.86:m?.62:0;c.dark+=(g-c.dark)*Math.min(1,t*7),c.rays+=((this.closing?0:m?1:0)-c.rays)*Math.min(1,t*7),c.x=_.x,c.y=_.tall*.5,c.z=_.z,i.glow.position.set(_.x+.5,1.7,_.z+1),i.glow.intensity+=((this.closing?0:3)-i.glow.intensity)*Math.min(1,t*5),i.paws.show(1+n*2),o.stir*=Math.exp(-t*9),o.eyesOpen=0,this.closing&&c.dark<.02&&this.finish(h,e)}rustle(e){e.def.kind==="box"?this.sfx.home("box"):e.def.kind==="coffin"||e.def.kind==="organ"?this.sfx.home("coffin"):this.sfx.fluff(),this.world.fx.burst(e.x,.5,e.z,{n:7,color:e.bits,up:2,out:1.3,size:.18})}release(e,t,n){const{world:i}=this;this.ring.close();const r=this.cat=new ol(t.cat,t.cat.id*2.3+.7),o=e.solid+.75+(r.scale>1.2?.25:0);this.to={x:e.x+Math.sin(vt)*o,z:e.z+Math.cos(vt)*o};const a=i.player,c=a.x-this.to.x,l=a.z-this.to.z,h=1.05*Math.max(1,r.scale);if(Math.hypot(c,l)<h){const d=c*Math.cos(vt)-l*Math.sin(vt)>=0?1:-1;a.nudgeX=this.to.x+Math.cos(vt)*h*d-a.x,a.nudgeZ=this.to.z-Math.sin(vt)*h*d-a.z}i.stage.scene.add(r.root),r.x=e.x,r.z=e.z,r.alpha=.01,r.update(n,.016),r.root.traverse(d=>d.layers.enable(Bi)),e.root.traverse(d=>d.layers.disable(Bi)),i.treat.visible=!1,e.stir=.4,e.readyAt=n+oi.rest/this.game.speed(),i.fx.burst(e.x,.6,e.z,{n:20,color:[...e.bits,"#ffffff"],up:3.2,out:2.2,size:.22}),this.sfx.bop();const u=r.tall>1.1;i.stage.look({x:this.to.x,y:r.tall*.5,z:this.to.z,zoom:Math.max(.23,Math.min(.56,.13+r.tall*.2)),elev:u?.32:.42,lift:.165},5),this.go("jump")}land(e,t,n){const{world:i,sfx:r}=this,o=this.cat,a=Bt(e.cat.species),c=Rn(a.rarity),l=Bn(e.cat.size).body==="small"?0:Bn(e.cat.size).body==="medium"?1:2;i.stage.bump(.02+c*.03+(l===2?.05:0)),t&&(i.stage.veil.ring=.01);const h=e.cat.mutation?ui(e.cat.mutation).color:n;i.stage.veil.color=a.rarity==="secret"?"#8a5cff":c>=2?n:h,i.fx.burst(o.x,.4,o.z,{n:14+c*14,color:[n,h,"#ffffff","#ffd23f"],up:3+c*.4,out:2+c*.3,size:.22+c*.015,life:1+c*.1}),c>=4?r.unlockFanfare():c>=2?r.revealAll():e.cat.mutation?r.gear("crown"):r.boop(),r.form(a.look.form??(e.cat.mutation==="mechanical"?"robot":void 0)),setTimeout(()=>r.meow(l,"happy"),260),this.card.show(e,this.timing)}close(){this.closing||(this.closing=!0,this.card.hide(),this.sfx.tap(),this.world.stage.veil.dark<.02&&(this.world.stage.veil.dark=.021))}finish(e,t){const n=this.cat;this.stage.veil.dark=this.stage.veil.rays=0,this.world.glow.intensity=0,n.root.traverse(i=>i.layers.disable(Bi)),n.do("idle",t),this.world.residents.follow(e.cat,n,e.settled,t),this.spot.stir=0,this.cat=null,this.find=null,this.world.paws.show(9),this.go("off"),this.onDone(e)}}class oM{constructor(e,t,n,i){this.world=e,this.game=n,this.say=i,this.def=null,this.ghost=new et,this.turn=0,this.ok=!1,this.was=null,this.pad=new Ge(new Io(1,32),new on({transparent:!0,opacity:.5,depthWrite:!1})),this.pad.rotation.x=-Math.PI/2,this.pad.position.y=.03,this.ghost.visible=!1,t.scene.add(this.ghost)}get active(){return!!this.def}start(e){const t=this.world.player;Math.hypot(t.x,t.z)>4.4&&(t.x=Ue.start.x,t.z=Ue.start.z),this.def=cr(e),this.turn=.3,this.ghost.clear(),this.ghost.add(yt(this.def.file,this.def.part,this.def.size,this.def.tint),this.pad),this.pad.scale.setScalar(this.def.size*.55),this.ghost.visible=!0,this.ghost.position.set(t.x,0,t.z)}move(e){this.was={...e},this.game.storeDecor(e),this.start(e.decor),this.turn=e.turn}cancel(){const e=this.was;this.stop(),e&&this.game.placeDecor(e)}stop(){this.def=null,this.was=null,this.ghost.visible=!1}actions(){return[{key:"put",icon:"check",label:this.ok?"Put it here":"No room here",disabled:!this.ok,tone:"go",act:()=>{if(!this.ok)return this.say("deny");const e={decor:this.def.id,x:this.ghost.position.x,z:this.ghost.position.z,turn:this.turn};this.stop(),this.game.placeDecor(e),this.world.syncDecor(e),this.say("place")}},{key:"cancel",icon:"close",label:"Cancel",act:()=>{this.say("turn"),this.cancel()}},{key:"turn",icon:"turn",label:"Turn",act:()=>{this.turn+=Math.PI/4,this.say("turn")}}]}update(e,t){if(!this.def)return;const n=this.world.player,i=.55+this.def.size*.5,r=n.x+Math.sin(n.heading)*i,o=n.z+Math.cos(n.heading)*i,a=Math.min(1,t*12);this.ghost.position.x+=(r-this.ghost.position.x)*a,this.ghost.position.z+=(o-this.ghost.position.z)*a,this.ghost.children[0].position.y=.14+Math.sin(e*5)*.04,this.ghost.children[0].rotation.y+=(this.turn-this.ghost.children[0].rotation.y)*a,this.ok=this.world.fits(this.ghost.position.x,this.ghost.position.z,this.def.size),this.pad.material.color.set(this.ok?"#6fe07f":"#ff6b5e")}}class aM{constructor(){this.islands=[],this.bridges=[],this.solids=[]}inside(e,t){return this.islands.some(n=>(e-n.x)**2+(t-n.z)**2<=n.r**2)||this.bridges.some(n=>cM(n,e,t))}step(e,t,n,i,r=.26){let o=e+n,a=t+i;for(const u of this.solids){const d=o-u.x,f=a-u.z,m=Math.hypot(d,f),_=u.r+r;if(m<_){const g=m>1e-4?_/m:0;o=g?u.x+d*g:u.x+_,a=g?u.z+f*g:u.z}}if(this.inside(o,a))return{x:o,z:a};let c={x:e,z:t},l=1/0;const h=(u,d)=>{const f=Math.hypot(u-o,d-a);f<l&&(l=f,c={x:u,z:d})};for(const u of this.islands){const d=o-u.x,f=a-u.z,m=Math.hypot(d,f)||1;h(u.x+d/m*(u.r-.001),u.z+f/m*(u.r-.001))}for(const u of this.bridges){const d=lM(u,o,a);h(d.x,d.z)}return c}}function Nd(s,e,t){const n=Math.hypot(s.x2-s.x1,s.z2-s.z1),i=(s.x2-s.x1)/n,r=(s.z2-s.z1)/n;return{len:n,ux:i,uz:r,along:(e-s.x1)*i+(t-s.z1)*r,across:-(e-s.x1)*r+(t-s.z1)*i}}function cM(s,e,t){const n=Nd(s,e,t);return n.along>=0&&n.along<=n.len&&Math.abs(n.across)<=s.half}function lM(s,e,t){const n=Nd(s,e,t),i=Math.max(0,Math.min(n.len,n.along)),r=Math.max(-s.half+.001,Math.min(s.half-.001,n.across));return{x:s.x1+n.ux*i-n.uz*r,z:s.z1+n.uz*i+n.ux*r}}function hM(s){const e=yt(s.file,s.part,s.size,s.tint);return e.position.set(s.x,0,s.z),e.rotation.y=s.turn??0,e}const uM=s=>()=>((s=s*16807%2147483647)-1)/2147483646;function dM(s,e){const t=uM(s.name.length*7919+11),n=s.id==="manor",i=new Yi(.035,.17,4),r=Ht(Ec(s.top,n?-.12:-.1),.8),o=new Xi(.045,7,5),a=n?["#c9a8ff","#8fe3d0"]:["#ffffff","#ffd36b","#ff9ec2"],c=[];for(let l=0;l<90;l++){const h=t()*Math.PI*2,u=Math.sqrt(t())*(s.r-.35),d=Math.cos(h)*u,f=Math.sin(h)*u,m=t();if(!e.some(_=>Math.hypot(_.x-d,_.z-f)<_.r))if(m<.62)for(let _=0;_<3;_++){const g=new Ge(i,r);g.position.set(d+(_-1)*.055,.075,f+_%2*.03),g.rotation.set(0,_,(1-_)*.32),g.scale.y=.8+t()*.5,c.push(g)}else{const _=Ht(a[Math.floor(t()*a.length)],.6);for(let p=0;p<5;p++){const v=new Ge(o,_);v.position.set(d+Math.cos(p*1.257)*.055,.055,f+Math.sin(p*1.257)*.055),v.scale.y=.45,c.push(v)}const g=new Ge(o,Ht(n?"#fff3c4":"#ffb21f",.6));g.position.set(d,.07,f),g.scale.setScalar(.8),c.push(g)}}return c}function fM(s,e){const t=new et,n=(a,c,l,h=.8)=>{const u=new Ge(a,Ht(c,h));return u.position.y=l,t.add(u),u},i=s.r+.28;n(new Ri(i,i-.05,.34,56),s.top,-.17,.85),n(new Ri(i-.12,i*.86,.75,40),s.side,-.7,.9);const r=n(new Yi(i*.8,i*.62,26),Ec(s.side,-.09),-1.05-i*.31,.95);r.rotation.x=Math.PI;for(const[a,c,l,h]of[[.4,.5,s.r*.62,.035],[-1.4,-1.2,s.r*.34,.055]]){const u=new Ge(new Io(l,36),Ht(Ec(s.top,h),.9));u.rotation.x=-Math.PI/2,u.position.set(a,h*.12,c),t.add(u)}t.add(...dM(s,[...e,...s.scenery.map(a=>({x:a.x,z:a.z,r:a.size*.5}))]));for(const a of s.scenery)t.add(hM(a));const o=wr(t);return o.position.set(s.x,0,s.z),o}function pM(s,e){const t=e.x-s.x,n=e.z-s.z,i=Math.hypot(t,n),r=t/i,o=n/i,a=s.r-.35,c=i-e.r+.35,l=new et,h=[],u=Math.round((c-a)/.3),d=e.id==="manor";for(let f=0;f<u;f++){const m=(f+.5)/u,_=a+(c-a)*m,g=new et,p=new Ge(new Ki(1.45,.11,.24),Ht(d?f%2?"#7a5fa0":"#8a6db4":f%2?"#d99c5f":"#e6ad70",.7));if(p.position.y=-.045,g.add(p),f%3===0)for(const b of[-1,1]){const y=new Ge(new Ri(.055,.065,.4,8),Ht(d?"#5a4274":"#b07a4e",.7));y.position.set(b*.7,.14,0);const T=new Ge(new Xi(.085,10,8),Ht(d?"#ffb347":"#fff3df",.5,0,d?"#ff8a1f":void 0));T.position.set(b*.7,.38,0),g.add(y,T)}ar(g);const v=wr(g);v.position.set(s.x+r*_,Math.sin(m*Math.PI)*0,s.z+o*_),v.rotation.y=Math.atan2(r,o),l.add(v),h.push(v)}return{group:l,planks:h,lane:{x1:s.x+r*(s.r-.4),z1:s.z+o*(s.r-.4),x2:s.x+r*(i-e.r+.4),z2:s.z+o*(i-e.r+.4),half:.58}}}function mM(s){const e=new et,t=[],n=s.id==="manor"?["#d9ccf7","#c9b8f0","#e9e0ff"]:["#ffffff","#f1f6ff","#ffffff"],i=(r,o,a,c)=>{for(let l=0;l<r;l++){const h=l/r*Math.PI*2+o,u=rl(c*(.9+l%3*.12),n[l%3]);u.position.set(Math.cos(h)*o,a+l%2*.25,Math.sin(h)*o),u.rotation.y=l,u.userData={home:u.position.clone(),size:u.scale.x},ar(u,!1,!1),t.push(u),e.add(u)}};return i(12,s.r*.95,.15,2.3),i(9,s.r*.6,.6,2.8),i(4,s.r*.2,.8,3),e.position.set(s.x,0,s.z),{group:e,puffs:t}}function gM(){const s=new et,e=[],t=new on({color:"#ffffff",transparent:!0,opacity:.4,depthWrite:!1});for(let n=0;n<9;n++){const i=wr(rl(2.6+n%3*.9));i.traverse(o=>{o.isMesh&&(o.material=t,o.castShadow=o.receiveShadow=!1)});const r={o:i,x:-22+n*5.2,z:-20+n*7%5*7,v:.12+n%3*.06};e.push(r),s.add(i)}return{group:s,update(n){for(const i of e)i.o.position.set(((i.x+n*i.v+25)%50+50)%50-25,-6,i.z)}}}const to=420;class _M{constructor(e){this.p=[],this.geo=new Mt,this.pos=new Float32Array(to*3),this.col=new Float32Array(to*4),this.siz=new Float32Array(to),this.c=new Me,this.geo.setAttribute("position",new Ft(this.pos,3)),this.geo.setAttribute("aCol",new Ft(this.col,4)),this.geo.setAttribute("aSize",new Ft(this.siz,1)),this.mat=new Kn({transparent:!0,depthWrite:!1,uniforms:{px:{value:1}},vertexShader:"attribute vec4 aCol; attribute float aSize; uniform float px; varying vec4 vC; void main() { vC = aCol; vec4 m = modelViewMatrix * vec4( position, 1.0 ); gl_Position = projectionMatrix * m; gl_PointSize = aSize * px * projectionMatrix[1][1] / - m.z; }",fragmentShader:`varying vec4 vC; void main() { vec2 q = abs( gl_PointCoord - 0.5 ) * 2.0; float d = pow( q.x, 0.62 ) + pow( q.y, 0.62 ); float a = smoothstep( 1.0, 0.72, d ) + smoothstep( 0.62, 0.2, length( q ) ) * 0.9; if ( a < 0.02 ) discard; gl_FragColor = vec4( vC.rgb, min( 1.0, a ) * vC.a ); 
#include <colorspace_fragment>
 }`});const t=new ed(this.geo,this.mat);t.frustumCulled=!1,t.renderOrder=10,t.layers.enable(1),e.add(t)}burst(e,t,n,i){const r=Array.isArray(i.color)?i.color:[i.color];for(let o=0;o<i.n&&this.p.length<to;o++){const a=Math.random()*Math.PI*2,c=(i.out??1.4)*(.35+Math.random()*.65),l=this.c.set(r[o%r.length]),h=i.spread??.15,u=(i.life??.8)*(.6+Math.random()*.6);this.p.push({x:e+(Math.random()-.5)*h*2,y:t+(Math.random()-.5)*h,z:n+(Math.random()-.5)*h*2,vx:Math.cos(a)*c,vz:Math.sin(a)*c,vy:(i.up??1.6)*(.4+Math.random()*.8),g:i.gravity??3,life:u,max:u,size:(i.size??.16)*(.6+Math.random()*.8),r:l.r,gr:l.g,b:l.b,drag:1.6})}}update(e,t){this.mat.uniforms.px.value=t;let n=0;for(const i of this.p){if(i.life-=e,i.life<=0)continue;const r=Math.exp(-i.drag*e);i.vx*=r,i.vz*=r,i.vy=i.vy*r-i.g*e,i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e;const o=i.life/i.max;this.pos.set([i.x,i.y,i.z],n*3),this.col.set([i.r,i.gr,i.b,Math.min(1,o*2.5)],n*4),this.siz[n]=i.size*(.5+.5*o),this.p[n++]=i}this.p.length=n,this.geo.setDrawRange(0,n);for(const i of["position","aCol","aSize"])this.geo.attributes[i].needsUpdate=!0}}class xM{constructor(e){this.idle=[],this.flying=[];for(let t=0;t<36;t++){const n=My();n.visible=!1,n.castShadow=t<12,e.add(n),this.idle.push(n)}}fly(e,t,n,i,r=0,o){const a=this.idle.pop();if(!a)return void o?.();this.flying.push({o:a,from:e.clone(),to:t,t:-r,time:n,high:i,done:o})}update(e){this.flying=this.flying.filter(t=>{if(t.t+=e,t.o.visible=t.t>=0,t.t<0)return!0;const n=Math.min(1,t.t/t.time),i=t.to();return t.o.position.lerpVectors(t.from,i,n*n*(3-2*n)),t.o.position.y+=Math.sin(n*Math.PI)*t.high,t.o.rotation.z+=e*9,t.o.rotation.y+=e*7,t.o.scale.setScalar(n>.85?1-(n-.85)*4:Math.min(1,n*6)),n<1?!0:(t.o.visible=!1,this.idle.push(t.o),t.done?.(),!1)})}}const vM=[{part:"v_mouse",size:.42,turn:0,fly:0,speed:.22,hop:!1,n:1},{part:"v_sheep",size:.62,turn:0,fly:0,speed:.11,hop:!0,n:1},{part:"v_bat",size:.5,turn:Math.PI/2,fly:1.3,speed:.3,hop:!1,n:2},{part:"v_dragon",size:.8,turn:0,fly:1.15,speed:.2,hop:!1,n:1},{part:"v_rocket",size:.95,turn:0,fly:1.9,speed:.26,hop:!1,n:1}],ki=(s,e,t,n)=>Math.hypot(s-t,e-n);class yM{constructor(e,t,n,i,r){this.scene=e,this.ground=t,this.stage=n,this.fx=i,this.poof=r,this.list=[],this.followers=[],this.visitors=[],this.visitorLevel=-1,this.frame=0,this.trail=[],this.houses=1}sync(e,t){const n=new Set(e.map(i=>i.id));this.list=this.list.filter(i=>n.has(i.cat.id)?!0:(i.actor.root.visible&&this.poof(i.actor.x,.3,i.actor.z),i.actor.dispose(),!1));for(const i of this.followers)i.settles&&!n.has(i.cat.id)&&(i.settles=!1);for(const i of e){if(this.list.some(a=>a.cat.id===i.id)||this.followers.some(a=>a.cat.id===i.id&&a.settles))continue;const r=this.free(i.id*1.7),o=new ol(i,i.id*2.3+.7);o.x=r.x,o.z=r.z,o.heading=.3,this.scene.add(o.root),this.settle(i,o,t,0)}}settle(e,t,n,i){t.rig.small=!0,t.do("idle",n),this.list.push({cat:e,actor:t,until:n+1+Math.random()*3,tx:t.x,tz:t.z,goal:"roam",house:-1,arrive:i,glitterAt:0})}free(e){for(let t=0;t<30;t++){const n=e*7.13+t*2.399,i=(Zt.r-.7)*Math.sqrt((e*.37+t*.618)%1*.92+.04),r=Math.cos(n)*i,o=Math.sin(n)*i;if(this.ground.solids.every(a=>ki(a.x,a.z,r,o)>a.r+.35))return{x:r,z:o}}return{x:0,z:.6}}follow(e,t,n,i){t.rig.small=!0,this.followers.push({cat:e,actor:t,since:i,settles:n,leaving:-1}),this.followers.filter(r=>r.leaving<0).length>3&&this.send(this.followers.find(r=>r.leaving<0))}send(e){e.leaving=0}visit(e){if(e!==this.visitorLevel){this.visitorLevel=e;for(const t of this.visitors)this.scene.remove(t.o);this.visitors=[],vM.slice(0,e).forEach((t,n)=>{for(let i=0;i<t.n;i++){const r=yt("visitors",t.part,t.size);this.scene.add(r),this.visitors.push({o:r,turn:t.turn,fly:t.fly,a:n*1.9+i*.5,speed:t.speed,r:3-n*.28-i*.3,hop:t.hop})}})}}nearest(e,t,n){let i=null;for(const r of this.list){const o=ki(r.actor.x,r.actor.z,e,t);o<n&&r.arrive>=1&&(n=o,i=r)}return i}pet(e,t){e.actor.do("idle",t),e.actor.do("happy",t),e.until=t+1.1,e.house=-1,e.actor.y=0,this.fx.burst(e.actor.x,e.actor.tall+.15,e.actor.z,{n:9,color:["#ff7f9f","#ffb3c8"],up:1.6,out:.7,size:.2,gravity:.6,life:1})}earner(){const e=this.list.filter(n=>n.actor.root.visible&&n.arrive>=1);if(!e.length)return null;let t=Math.random()*e.reduce((n,i)=>n+Math.sqrt(wn(i.cat)),0);return e.find(n=>(t-=Math.sqrt(wn(n.cat)))<=0)??e[0]}update(e,t,n,i){this.frame++,this.trailOf(n);for(const r of[...this.followers])this.moveFollower(r,e,t,n,i);for(const[r,o]of this.list.entries())this.live(o,r,e,t,n);for(const r of this.visitors){r.a+=r.speed*t;const o=Math.cos(r.a)*r.r,a=Math.sin(r.a)*r.r*.95,c=r.fly?r.fly+Math.sin(e*2+r.a*3)*.12:r.hop?Math.abs(Math.sin(e*4))*.12:0;r.o.position.set(o,c,a),r.o.rotation.set(0,-r.a-Math.PI/2+r.turn,r.fly?0:Math.sin(e*11)*.06)}}trailOf(e){const t=this.trail[0];(!t||ki(t.x,t.z,e.x,e.z)>.12)&&(this.trail.unshift({x:e.x,z:e.z}),this.trail.length>60&&this.trail.pop())}moveFollower(e,t,n,i,r){const o=e.actor,a=this.followers.filter(u=>u.leaving<0).indexOf(e);if(e.leaving>=0){if(e.leaving+=n,o.do("happy",t),o.alpha=Math.max(.001,1-Math.max(0,e.leaving-.5)*5),o.update(t,n),e.leaving<.7)return;if(this.poof(o.x,.35,o.z),this.followers=this.followers.filter(d=>d!==e),!e.settles)return void o.dispose();const u=this.free(e.cat.id*1.7);o.x=u.x,o.z=u.z,o.alpha=1,this.settle(e.cat,o,t,0);return}const c=ki(o.x,o.z,Zt.x,Zt.z)<Zt.r-.5;if(e.settles&&c&&t-e.since>1.6){this.followers=this.followers.filter(u=>u!==e),this.settle(e.cat,o,t,1),o.do("hop",t);return}if(!r&&t-e.since>(e.settles?30:5))return this.send(e);const l=this.trail[Math.min(this.trail.length-1,5+a*5)]??i,h=ki(o.x,o.z,l.x,l.z);h>.25&&t-e.since>.2?(o.do("walk",t),o.go(l.x,l.z,Math.min(5.5,1.6+h*2.6),n)):(o.do("idle",t),o.heading=.3),o.update(t,n)}live(e,t,n,i,r){const o=e.actor,a=this.stage.toScreen(o.x,.4,o.z,90)!==null;if(o.root.visible=a,e.arrive=Math.min(1,e.arrive+i*2.4),o.alpha=e.arrive<1?Math.max(.001,Math.sin(e.arrive*1.57)*(1+.25*Math.sin(e.arrive*3.14))):1,o.act==="walk")if(o.go(e.tx,e.tz,(.55+e.cat.id%5*.06)*(.7+o.scale*.3),i))if(e.goal==="sleep"){const l=Ue.houses[e.house];l&&!this.list.some(h=>h!==e&&h.house===e.house&&h.actor.act==="nap")?(o.x=l.x,o.z=l.z,o.y=l.seat):e.house=-1,o.heading=.3,o.do("nap",n),e.until=n+9+Math.random()*9}else e.goal==="eat"?(o.heading=Math.atan2(Ue.bowl.x-o.x,Ue.bowl.z-o.z),o.do("idle",n),e.until=n+2.5+Math.random()*2):(o.do("idle",n),e.until=n+1.5+Math.random()*3.5);else{const l=this.ground.step(o.x,o.z,0,0,.2);ki(l.x,l.z,o.x,o.z)>.002&&(o.x=l.x+(Math.random()-.5)*.01,o.z=l.z+(Math.random()-.5)*.01),n>e.until&&o.do("idle",n)}else if(n>e.until)this.decide(e,n);else if(o.act==="idle"&&e.goal!=="eat"){const l=ki(r.x,r.z,o.x,o.z)<1.8;o.heading=l?Math.atan2(r.x-o.x,r.z-o.z):.3+Math.sin(n*.5+o.seed)*.6}if(!a||this.list.length>8&&(this.frame+t)%2)return;o.update(n,this.list.length>8?i*2:i);const c=o.glitter;c&&n>e.glitterAt&&(e.glitterAt=n+.5+Math.random()*.7,this.fx.burst(o.x,o.y+o.tall*.6,o.z,{n:1,color:c,up:.5,out:.25,size:.17,gravity:0,life:1.1,spread:.25}))}decide(e,t){const n=e.actor;if(e.house>=0){const c=Ue.houses[e.house];n.x=c.x+Math.sin(c.turn)*(c.r+.35),n.z=c.z+Math.cos(c.turn)*(c.r+.35);const l=Math.hypot(n.x,n.z);l>Zt.r-.4&&(n.x*=(Zt.r-.4)/l-.12,n.z*=(Zt.r-.4)/l-.12),n.y=0,e.house=-1}const r=Math.random();if(e.goal="roam",n.act==="nap"||r<.14){n.do("stretch",t),e.until=t+1.7;return}if(r<.24){n.do("idle",t),n.do("hop",t),e.until=t+.6;return}const o=Ue.houses.slice(0,this.houses).map((c,l)=>({h:c,i:l})).filter(c=>c.h.seat>=0&&!this.list.some(l=>l.house===c.i)),a=!!n.attrs.look?.vehicle||!!n.attrs.look?.stretch;if(r<.42&&o.length&&!a&&n.scale<1.2){const c=o[Math.floor(Math.random()*o.length)];e.goal="sleep",e.house=c.i;const l=c.h.r+.3;e.tx=c.h.x+Math.sin(c.h.turn)*l,e.tz=c.h.z+Math.cos(c.h.turn)*l,Math.hypot(e.tx,e.tz)>Zt.r-.3&&(e.tx=c.h.x*.86,e.tz=c.h.z*.86)}else if(r<.5){n.do("nap",t),e.until=t+7+Math.random()*6;return}else if(r<.64){e.goal="eat";const c=Math.random()*6.28;e.tx=Ue.bowl.x+Math.cos(c)*.75,e.tz=Ue.bowl.z+Math.sin(c)*.75}else{const c=this.free(e.cat.id+t);e.tx=c.x,e.tz=c.z}n.do("walk",t),e.until=t+12}}const MM={box:{file:"workshop-kit",part:"crate",size:.86,solid:.4,eyes:[.36,.42],bits:["#d99c5f","#f0c48f"]},bush:{file:"garden-kit",part:"prop_bush",size:1.15,solid:.46,eyes:[.42,.52],bits:["#6fbf3f","#a5db5c","#ff9ec2"]},stump:{file:"garden-kit",part:"crate",size:1,solid:.44,eyes:[.28,.5],bits:["#b0713a","#8fce4f"]},basket:{file:"garden-kit",part:"dest_basket",size:.95,solid:.42,eyes:[.3,.46],bits:["#e0a860","#ffffff"]},pumpkin:{file:"gothic-kit",part:"prop_pumpkin",size:.98,solid:.44,eyes:[.62,.46],bits:["#ff9a3c","#ffcf6b"]},coffin:{file:"gothic-kit",part:"dest_coffin",size:1.1,solid:.46,eyes:[.42,.44],bits:["#d8264f","#f5e6ff"]},cauldron:{file:"gothic-hall",part:"hall_cauldron",size:.98,solid:.43,eyes:[.72,.3],bits:["#4ff0b0","#b6ffe0"]},organ:{file:"gothic-kit",part:"prop_organ",size:1.15,solid:.5,eyes:[.6,.42],bits:["#ffcf6b","#d8264f"]}},Dd=new Qc(.88,1,40),SM=new Zi(.2,.2);class bM{constructor(e,t,n,i){this.def=e,this.env=t,this.x=n,this.z=i,this.root=new et,this.eyes=new et,this.stir=0,this.readyAt=0,this.eyesOpen=0,this.pop=0;const r=this.look=MM[e.kind];this.solid=r.solid,this.bits=r.bits,this.body=yt(r.file,r.part,r.size,"#ff8fae"),this.body.rotation.y=e.turn??0,this.root.add(this.body);for(const o of[-1,1]){const a=new et,c=new Ge(new Xi(.075,14,10),new on({color:"#ffe66b",toneMapped:!1}));c.scale.set(1,1.1,.5);const l=new Ge(new Xi(.05,10,8),new on({color:"#2a1a2e"}));l.scale.set(.42,1,.4),l.position.z=.028,a.add(c,l),a.position.set(o*.12,0,0),this.eyes.add(a)}this.eyes.position.set(.15,r.eyes[0],r.eyes[1]+.03),this.eyes.visible=!1,this.eyes.rotation.y=.3,this.root.add(this.eyes),this.ring=new Ge(Dd,new on({color:"#ffffff",transparent:!0,depthWrite:!1,toneMapped:!1})),this.ring.rotation.x=-Math.PI/2,this.ring.position.y=.025,this.ring.renderOrder=1,this.root.add(this.ring),this.root.position.set(n,0,i)}ready(e){return e>=this.readyAt}update(e,t,n,i){const r=this.ready(e);this.pop=Math.min(1,this.pop+t*3);const o=(e*.42+this.x*.37+this.z*.21)%1,a=r&&!i&&o<.2?Math.sin(o/.2*Math.PI)*.5:0,c=Math.max(this.stir,a),l=e*(this.stir>a?24:26);this.body.rotation.z=Math.sin(l)*.12*c,this.body.rotation.x=Math.cos(l*.8)*.06*c,this.body.position.y=Math.abs(Math.sin(l*.5))*.09*c;const h=r?1:.86,u=this.body.scale.x+(h-this.body.scale.x)*Math.min(1,t*6);this.body.scale.set(u,u*(1+Math.sin(l*.6)*.07*c),u),this.root.scale.setScalar(this.pop<1?Math.max(.01,Math.sin(this.pop*1.57)*(1+.2*Math.sin(this.pop*3.14))):1),this.eyes.visible=this.eyesOpen>.02;const d=e*.9%1>.93?.1:1;this.eyes.scale.set(1,Math.max(.05,this.eyesOpen*d),1);const f=this.ring.material;f.opacity+=((r&&!i?n?1:.5:0)-f.opacity)*Math.min(1,t*8),f.color.set(n?"#ffd23f":"#ffffff"),this.ring.visible=f.opacity>.02,this.ring.scale.setScalar(this.look.size*.5+.3+Math.sin(e*4)*(n?.05:.025))}}class wM{constructor(){this.root=new et,this.prints=[];for(let e=0;e<7;e++){const t=new Ge(SM,new on({map:Sy(),color:"#7a4a2a",transparent:!0,opacity:0,depthWrite:!1}));t.renderOrder=2,this.prints.push(t),this.root.add(t)}}lay(e,t,n,i){this.prints.forEach((r,o)=>{const a=.62+(6-o)*.24,c=(o%2?1:-1)*.09;r.position.set(e+Math.sin(n)*a+Math.cos(n)*c,.03,t+Math.cos(n)*a-Math.sin(n)*c),r.rotation.set(-Math.PI/2,0,n),r.material.color.set(i)})}show(e){this.prints.forEach((t,n)=>{const i=Math.max(0,Math.min(1,e*8-n));t.material.opacity=.75*i*Math.max(0,1-Math.max(0,e-1)*2),t.visible=i>0&&e<1.5})}}function TM(){const s=new et,e=yt("gothic-kit","crate",.75);s.add(e);for(const t of[-1,1]){const n=yt("gothic-kit","prop_candelabra",.42);n.position.set(t*.62,0,0),s.add(n)}return wr(s)}function Ra(s,e){const t=new Ge(Dd,new on({color:e,transparent:!0,opacity:.85,depthWrite:!1,toneMapped:!1}));return t.rotation.x=-Math.PI/2,t.position.y=.02,t.scale.setScalar(s),t.renderOrder=1,t}const EM=3.7;class AM{constructor(e,t){this.stage=e,this.game=t,this.ground=new aM,this.paws=new wM,this.player={x:Ue.start.x,z:Ue.start.z,heading:.3,moving:!1,speed:0,pace:0,cheer:0,nudgeX:0,nudgeZ:0},this.courier=new Pd,this.spots=[],this.glow=new hd("#fff",0,5,1.4),this.treat=new et,this.gates=[],this.decor=new Map,this.wellExtras=new et,this.bowl=null,this.bench=new et,this.houses=[],this.pops=[],this.bridges=new Map,this.covers=new Map,this.hidden=new Map,this.clouds=gM(),this.arrowAt=null,this.bridgeT=new Map,this.treatLevel=-1,this.place=Zt;const n=e.scene;this.fx=new _M(n),this.coins=new xM(n),this.residents=new yM(n,this.ground,e,this.fx,(d,f,m)=>this.poof(d,f,m)),n.add(this.clouds.group,this.paws.root,this.glow,this.treat),this.glow.layers.enable(1);const i=[Al,Ue.well,Ue.bench,Ue.bowl,...Ue.houses].map(d=>({x:d.x,z:d.z,r:.75}));for(const d of Pa){const f=Xn.find(_=>_.id===d.id),m=fM(d,f?f.spots.map(_=>({x:_.x,z:_.z,r:.85})):i);n.add(m),f&&this.hidden.set(f.id,m);for(const _ of d.scenery)_.solid&&this.ground.solids.push({key:"scenery",x:d.x+_.x,z:d.z+_.z,r:_.solid})}const r=en("manor");for(let d=-4;d<=4;d++)this.ground.solids.push({key:"scenery",x:r.x+d*.75,z:r.z-3.45,r:.5});this.ground.islands.push({x:Zt.x,z:Zt.z,r:Zt.r-.1});for(const d of cf){const f=pM(Ia(d.from),en(d.to));if(n.add(f.group),this.bridges.set(d.to,f),t.isOpen(d.to))this.open(d.to,!1);else{f.group.visible=!1;const m=mM(en(d.to));n.add(m.group),this.covers.set(d.to,{...m,t:-1});const _=TM(),g=Ia(d.from),p=en(d.to),v=Math.hypot(p.x-g.x,p.z-g.z),b=(g.r-.55)/v,y={env:d.to,x:g.x+(p.x-g.x)*b,z:g.z+(p.z-g.z)*b,o:_};_.position.set(y.x,0,y.z),_.rotation.y=vt+.25;const T=Ra(1.05,"#d9c2ff");_.add(T),n.add(_),this.gates.push(y),this.ground.solids.push({key:`gate-${d.to}`,x:y.x,z:y.z,r:.42})}}const o=Ue.well;this.well=yt("medieval-castle","scn_well",1.05),this.well.position.set(o.x,0,o.z),this.well.rotation.y=.45;const a=Ra(1.05,"#ffd23f");a.position.set(o.x,.02,o.z),this.wellExtras.position.set(o.x,0,o.z),this.bench.position.set(Ue.bench.x,0,Ue.bench.z),this.bench.rotation.y=Ue.bench.turn,this.bench.add(yt("workshop-kit","prop_workbench",1.35));const c=Ra(1.12,"#7fd4ff");this.bench.add(c),n.add(this.well,a,this.wellExtras,this.bench),this.ground.solids.push({key:"well",...o},{key:"bench",...Ue.bench}),this.addSpot(Al,"meadow",Zt),this.furnish(!1),this.syncDecor(),this.pose(0,.016);for(const d of["courier_hat","courier_bag"]){const f=my("moments",d);ar(f),this.courier.wear(f)}n.add(this.courier.root),this.arrow=new et;const l=new Jn({color:"#ffc62e",emissive:"#ff9d00",emissiveIntensity:.45,roughness:.35}),h=new Ge(new Yi(.24,.32,4),l);h.rotation.x=Math.PI;const u=new Ge(new Ki(.17,.24,.17),l);u.position.y=.27,u.rotation.y=Math.PI/4,this.arrow.add(h,u),this.arrow.visible=!1,n.add(this.arrow)}addSpot(e,t,n){const i=new bM(e,t,n.x+e.x,n.z+e.z);this.spots.push(i),this.stage.scene.add(i.root),this.ground.solids.push({key:"spot",x:i.x,z:i.z,r:i.solid})}furnish(e){const t=this.game.state.levels,n=this.stage.scene;if(Ue.houses.slice(0,t.room+1).forEach((r,o)=>{if(this.houses[o])return;const a=yt(r.file,r.part,r.size,r.tint||void 0);a.position.set(r.x,0,r.z),a.rotation.y=r.turn,n.add(a),this.houses[o]=a,this.ground.solids.push({key:"house",x:r.x,z:r.z,r:r.r}),e&&this.appear(a,r.x,r.z)}),this.residents.houses=t.room+1,this.residents.visit(t.visitors),this.bowl?.userData.level!==t.bowl){const r=Rd(t.bowl);ar(r),r.userData.level=t.bowl,r.position.set(Ue.bowl.x,0,Ue.bowl.z),this.bowl?n.remove(this.bowl):this.ground.solids.push({key:"bowl",...Ue.bowl}),n.add(r),this.bowl=r,e&&this.appear(r,Ue.bowl.x,Ue.bowl.z)}[["garden-kit","prop_tulips",.42,-.72,.42],["garden-kit","prop_flowerbed",.62,.78,.2],["winter-decor","lights_lamppost",.36,-.75,-.45],["winter-decor","lights_starStand",.55,.75,-.55]].slice(0,t.well).forEach(([r,o,a,c,l],h)=>{if(this.wellExtras.children[h])return;const u=yt(r,o,a);u.position.set(c,0,l),this.wellExtras.add(u),e&&this.appear(u,Ue.well.x+c,Ue.well.z+l)});for(const[r,o,a]of[["toy",t.toy,()=>yt("visitors","v_mouse",.3)],["nip",t.catnip,()=>yt("workshop-kit","prop_plant",.45)],["fish",t.treats,()=>Rc(t.treats)]]){const c=this.bench.getObjectByName(r);if(!o||c?.userData.level===o)continue;c&&this.bench.remove(c);const l=a();l.name=r,l.userData.level=o,r==="toy"?l.position.set(.42,.68,.05):r==="fish"?(l.position.set(-.05,.74,.15),l.scale.setScalar(1.3)):(l.position.set(-.95,0,.1),l.scale.setScalar(.8+o*.18)),this.bench.add(l),e&&this.appear(l,this.bench.position.x,this.bench.position.z)}for(const r of Xn)if(this.game.isOpen(r.id))for(const o of r.spots)(o.needs??0)<=t.spots&&!this.spots.some(a=>a.def===o)&&this.addSpot(o,r.id,r);if(this.treatLevel!==t.treats){this.treatLevel=t.treats,this.treat.clear();const r=Rc(t.treats);ar(r,!0,!1),this.treat.add(r),this.treat.visible=!1}}appear(e,t,n){this.pops.push({o:e,t:0,size:e.scale.x}),this.poof(t,.3,n),this.fx.burst(t,.5,n,{n:18,color:["#ffd23f","#ffffff","#ff9ec2"],up:2.6,out:1.6,size:.22})}poof(e,t,n){this.fx.burst(e,t,n,{n:12,color:"#ffffff",out:1.5,up:1,size:.34,gravity:-.3,life:.5,spread:.2})}syncDecor(e){const t=new Set(this.game.state.placed);for(const[n,i]of this.decor)t.has(n)||(this.stage.scene.remove(i),this.decor.delete(n));for(const n of t){const i=cr(n.decor);if(this.decor.has(n)||!i)continue;const r=yt(i.file,i.part,i.size,i.tint);r.position.set(n.x,0,n.z),r.rotation.y=n.turn,this.stage.scene.add(r),this.decor.set(n,r),n===e&&this.appear(r,n.x,n.z)}this.ground.solids=this.ground.solids.filter(n=>n.key!=="decor");for(const n of t)this.ground.solids.push({key:"decor",x:n.x,z:n.z,r:Math.min(.5,(cr(n.decor)?.size??.5)*.36)})}fits(e,t,n){const i=n*.4;if(Math.hypot(e,t)>Zt.r-i-.1)return!1;for(const r of this.bridges.values())if(Math.hypot(r.lane.x1-e,r.lane.z1-t)<i+.7)return!1;return this.ground.solids.every(r=>Math.hypot(r.x-e,r.z-t)>r.r+i+(r.key==="decor"||r.key==="scenery"?0:.28))}open(e,t){const n=en(e),i=this.bridges.get(e);this.ground.islands.push({x:n.x,z:n.z,r:n.r-.1}),this.ground.bridges.push(i.lane),i.group.visible=!0,this.ground.solids=this.ground.solids.filter(o=>o.key!==`gate-${e}`);for(const o of this.gates)o.env===e&&this.stage.scene.remove(o.o);if(this.gates=this.gates.filter(o=>o.env!==e),!t)return;this.bridgeT.set(e,0);const r=this.covers.get(e);r&&(r.t=0),this.furnish(!0)}wellTop(){return new D(Ue.well.x,.55,Ue.well.z)}playerTop(){return new D(this.player.x,.6,this.player.z)}lanes(){return Object.fromEntries([...this.bridges].map(([e,t])=>[e,[[t.lane.x1,t.lane.z1],[t.lane.x2,t.lane.z2]]]))}walk(e,t,n){const i=this.player,r=Math.min(1,Math.hypot(e,t)),o=r*EM;if(i.speed+=(o-i.speed)*Math.min(1,n*14),r>.02){const a=Math.cos(vt),c=Math.sin(vt),l=(e*a+t*c)/r,h=(t*a-e*c)/r,u=this.ground.step(i.x,i.z,l*i.speed*n,h*i.speed*n);i.pace+=Math.hypot(u.x-i.x,u.z-i.z),i.x=u.x,i.z=u.z,i.heading=Math.atan2(l,h),i.moving=!0}else i.moving=!1;this.place=Pa.reduce((a,c)=>Math.hypot(i.x-c.x,i.z-c.z)-c.r<Math.hypot(i.x-a.x,i.z-a.z)-a.r?c:a)}pose(e,t){const n=this.player;if(n.nudgeX||n.nudgeZ){const a=Math.min(1,t*6),c=this.ground.step(n.x,n.z,n.nudgeX*a,n.nudgeZ*a);n.x=c.x,n.z=c.z,n.nudgeX*=1-a,n.nudgeZ*=1-a,Math.hypot(n.nudgeX,n.nudgeZ)<.02&&(n.nudgeX=n.nudgeZ=0)}const i=n.moving?.01+n.pace*9:0,r=n.cheer>e,o=e%.5/.5;this.courier.update({key:"",X:n.x,Y:r?Math.sin(o*Math.PI)*.25:0,Z:n.z,heading:(n.moving||r,n.heading),attrs:{color:"white",size:"medium"},bob:Math.abs(Math.sin(i)),walk:i,mood:r?"happy":null,squash:r&&o<.14?.15:0,rot:0,alpha:1,seed:1,scale:1.12,belly:0,air:!1,breathe:!0},e,t)}update(e,t,n,i,r){this.pose(e,t),this.clouds.update(e);for(const a of this.spots)a.update(e,t,a===i,n);this.residents.update(e,t,this.player,n),this.fx.update(t,r),this.coins.update(t),this.pops=this.pops.filter(a=>(a.t=Math.min(1,a.t+t*2.6),a.o.scale.setScalar(a.size*Math.max(.01,a.t<1?Math.sin(a.t*1.57)*(1+.35*Math.sin(a.t*3.14)):1)),a.t<1));for(const[a,c]of this.bridgeT){const l=c+t;this.bridgeT.set(a,l);const h=this.bridges.get(a).planks;h.forEach((u,d)=>{const f=Math.max(0,Math.min(1,(l-.5-d*.09)*4));u.scale.setScalar(Math.max(.001,f<1?f*(1+.5*Math.sin(f*3.14)):1)),u.position.y=(1-f)*-1.2}),l>.6+h.length*.09+.3&&this.bridgeT.delete(a)}for(const[a,c]of this.covers)c.t>=0&&(c.t+=t),c.puffs.forEach((l,h)=>{const u=l.userData.home,d=c.t<0?0:Math.max(0,Math.min(1,(c.t-1-h%5*.08)/1.1));l.position.set(u.x*(1+d*.9),u.y+Math.sin(e*.7+h)*.06+d*1.4,u.z*(1+d*.9)),l.scale.setScalar(Math.max(.001,l.userData.size*(1-d*d)))}),c.t>2.6&&(this.stage.scene.remove(c.group),this.covers.delete(a));const o=this.arrowAt;this.arrow.visible=!!o&&!n,o&&(this.arrow.position.set(o.x,o.y+.35+Math.abs(Math.sin(e*4))*.22,o.z),this.arrow.rotation.y=e*2.2)}}const RM=1.45,Si=document.getElementById("app"),no=document.getElementById("view"),Eo=document.getElementById("splash"),CM=performance.now();async function LM(){const s=Eo.querySelector(".load i");try{await Promise.all([py(e=>s.style.width=`${e*100}%`),document.fonts.ready])}catch(e){console.error(e),Eo.querySelector(".load").replaceWith(B("p","loadFail","The cats could not be loaded. Check your connection and reload."));return}PM()}function PM(){const s=new qd,e=new Hd,t=new vf(yf(),()=>Date.now(),Math.random);s.setMuted(t.state.muted),e.muted=t.state.muted;const n=new nM(no),i=new AM(n,t);let r;const o=new Zy(Si,W=>{s.tap(),r.show(W)},()=>{s.tap(),r.show("settings")}),a=new eM(Si),c=new jy(Si),l=new rM(i,n,t,s,a,c),h=new Jy(no,Si),u=new oM(i,n,t,W=>W==="deny"?s.deny():W==="turn"?s.rotate():s.place());let d=0,f=0,m=null,_=null;r=new Qy(Si,t,{sound:W=>({tap:()=>s.tap(),buy:()=>s.buy(),deny:()=>s.deny(),claim:()=>s.jingle(),swish:()=>s.swish()})[W](),placeDecor:W=>{r.close(),u.start(W)},moveDecor:W=>{r.close(),u.move(W)},toggleSound:()=>{const W=!t.state.muted;return t.setMuted(W),s.setMuted(W),e.muted=W,W},resetGame:()=>{t.reset(),location.reload()},onToggle:W=>{h.release(),o.quiet(W)}});const g=()=>t.state.active.map(W=>t.cat(W)),p=()=>{s.unlock(),e.start()};for(const W of["pointerdown","keydown"])window.addEventListener(W,p,{capture:!0});t.on(W=>{if(W.type==="residents"&&!l.busy)i.residents.sync(g(),d);else if(W.type==="upgraded"){i.furnish(!0);const z=Cc(W.id);o.toast(B("b","",z.steps[W.level].name),B("br"),z.effect(z.steps[W.level].value)),i.player.cheer=d+1}else W.type==="decor"?i.syncDecor():W.type==="unlocked"&&v(W.env);W.type==="coins"&&o.bumpCoins()}),l.onDone=W=>{i.residents.sync(g(),d),W.isNew&&o.cheer("dex"),_=t.state.finds===1?"collect":_},c.onTap=()=>l.tap();function v(W){const z=en(W);i.open(W,!0),m={x:z.x*.8,y:0,z:z.z*.8,zoom:1.35},f=d+3.4,s.unlockFanfare(),n.bump(.1),setTimeout(()=>o.enter(z.name),1400),setTimeout(()=>s.revealAll(),1500)}let b=0,y=2;function T(){const W=t.collect();if(!W)return;b=d+3;const z=Math.min(14,4+Math.floor(Math.log2(W+1)));for(let ce=0;ce<z;ce++)i.coins.fly(i.wellTop(),()=>i.playerTop(),.42+Math.random()*.12,.9+Math.random()*.5,ce*.045,()=>{s.coin(ce),i.fx.burst(i.player.x,.7,i.player.z,{n:2,color:"#ffd23f",up:1.4,out:.8,size:.18})});const te=n.toScreen(i.player.x,1.2,i.player.z);te&&o.float(te.x,te.y,`+${gt(W)}`,"gold"),_==="collect"&&(_="more"),t.saveIfNeeded()}function E(){let W=null,z=RM;for(const te of i.spots){const ce=Math.hypot(te.x-i.player.x,te.z-i.player.z)-te.solid*.5;ce<z&&te.ready(d)&&(z=ce,W=te)}return W}const x=(W,z,te)=>Math.hypot(i.player.x-W,i.player.z-z)<te;function w(W){if(W)return{key:`spot${W.def.id}`,icon:"paw",label:"Attract a cat",act:()=>l.start(W)};for(const te of i.gates){if(!x(te.x,te.z,1.5))continue;const ce=en(te.env),ve=t.state.coins>=ce.price;return{key:`gate${te.env}`,icon:"lock",label:`Open ${ce.name.replace("The ","")}`,sub:ve?`${gt(ce.price)} coins`:`${gt(ce.price-t.state.coins)} coins to go`,disabled:!ve,tone:"gold",act:()=>ve?t.unlock(te.env):s.deny()}}if(x(Ue.bench.x,Ue.bench.z,1.5))return{key:"bench",icon:"up",label:"Upgrades",tone:"gold",act:()=>{s.tap(),r.show("upgrades")}};const z=i.residents.nearest(i.player.x,i.player.z,1.05);return z&&t.state.finds>1?{key:"pet",icon:"paw",label:`Pet ${Bt(z.cat.species).name}`,tone:"plain",act:()=>{i.residents.pet(z,d),s.purring(1,.6,.9),s.mrrp(1)}}:null}h.onAction=()=>{r.open||(l.busy?l.tap():o.press())},h.onTap=()=>l.busy&&l.tap(),no.addEventListener("pointerdown",()=>l.busy&&l.step==="ring"&&l.tap()),h.onBack=()=>{r.back()||u.active&&u.cancel()};const I=()=>Math.min(...Vi.map(W=>t.next(W.id)?.price??1/0));function C(){const W=t.state,z=!l.busy&&d>f;o.setCoins(W.coins,t.income()),o.showPurse(W.finds>0);const te=W.coins>=I(),ce=Vi.some(Xe=>W.levels[Xe.id]>0);te&&W.finds>=2&&t.tip("upgrades"),o.showNav("upgrades",ce||t.knows("upgrades")),o.showNav("dex",W.finds>=2),o.showNav("cats",W.finds>=3),o.dot("upgrades",te,te&&!ce),o.dot("dex",W.unseen.length>0||t.claimable().length>0),o.dot("cats",!t.bestIsIn());const ve=t.nextEnv();o.setGoal(ve&&W.finds>=4?{text:W.coins>=ve.price?`Open ${ve.name} at the gate!`:`${ve.name}: ${gt(W.coins)} / ${gt(ve.price)}`,share:W.coins/ve.price}:null);let oe=null,Re=null;if(z&&!r.open&&!u.active){if(W.finds===0){const Xe=i.spots.find(Ee=>Ee.def.id==="start");oe={x:Xe.x,y:.95,z:Xe.z},Re=E()?null:"Something is in that box! Drag to walk"}else if(_==="collect")oe={x:Ue.well.x,y:1.6,z:Ue.well.z},Re="Your cat earns coins. Go get them!";else if(te&&!ce&&t.knows("upgrades"))oe={x:Ue.bench.x,y:1.35,z:Ue.bench.z},Re="You can afford your first upgrade!";else if(W.finds<3){const Xe=i.spots.filter(Ee=>Ee.ready(d)).sort((Ee,je)=>Math.hypot(Ee.x-i.player.x,Ee.z-i.player.z)-Math.hypot(je.x-i.player.x,je.z-i.player.z))[0];Xe&&!E()&&(oe={x:Xe.x,y:1.05,z:Xe.z}),Re=E()?null:"More cats are hiding close by"}else if(ve&&W.coins>=ve.price){const Xe=i.gates.find(Ee=>Ee.env===ve.id);Xe&&(oe={x:Xe.x,y:1.1,z:Xe.z})}}u.active&&(Re="Walk to where it should stand"),i.arrowAt=oe,o.say(z?Re:null)}const N=ri("").innerHTML,F='<span class="lockIcon">🔒</span>';function q(){const W=t.state,z=!l.busy&&!r.open,te=Math.floor(W.well),ce=t.wellFull();o.label("well",z&&W.finds>0&&te>=1?n.toScreen(Ue.well.x,1.5,Ue.well.z):null,`${N}<b>${gt(te)}</b>${ce?"<small>Full!</small>":""}`,`coinLabel ${ce?"full":""}`);for(const ve of Xn){const oe=i.gates.find(Re=>Re.env===ve.id);o.label(`gate-${ve.id}`,z&&oe&&W.finds>0&&!x(oe.x,oe.z,1.5)?n.toScreen(oe.x,1.15,oe.z):null,`${F}<b>${ve.name}</b><span>${N}${gt(ve.price)}</span>`,`gateLabel ${W.coins>=ve.price?"can":""}`)}o.label("bench",z&&W.coins>=I()&&W.finds>1&&!x(Ue.bench.x,Ue.bench.z,1.5)?n.toScreen(Ue.bench.x,1.45,Ue.bench.z):null,"<b>Upgrade ready</b>","benchLabel")}const P=()=>{const W=Si.getBoundingClientRect();n.resize(Math.max(1,W.width),Math.max(1,W.height)),Si.classList.toggle("wide",W.width>W.height)};new ResizeObserver(P).observe(Si),P(),i.residents.sync(g(),0),n.mood(i.place.light,0,!0),n.look({x:i.player.x,y:.3,z:i.player.z-.6,zoom:.84},6,!0),o.setCoins(t.state.coins,t.income(),!0);let V=i.place.id,Z=0,G=0;function ie(W){d+=W,Cd.value=d,o.busy(l.busy);const z=!l.busy&&!r.open&&d>f,te=z?h.read():{x:0,y:0};i.walk(te.x,te.y,W),l.update(d,W),u.update(d,W);const ce=z&&!u.active?E():null,ve=z?u.active?u.actions():[w(ce)]:null;if(o.setAction(ve?.[0]??null,ve?.slice(1)??[]),!l.busy){const oe=i.player;d<f&&m?n.look(m,2.4):n.look({x:oe.x,y:.3,z:oe.z-.5,zoom:.84},5)}if(n.mood((d<f&&m?Ia(t.state.envs[t.state.envs.length-1]):i.place).light,W),i.update(d,W,l.busy,ce,no.height),i.place.id!==V&&(V=i.place.id,o.enter(i.place.name),e.play(V)),t.tick(),z&&d>b&&t.state.well>=1&&x(Ue.well.x,Ue.well.z,1.35)&&T(),d>y&&!l.busy){const oe=i.residents.list.length;y=d+Math.max(.5,2.6-oe*.16)*(.7+Math.random()*.6);const Re=i.residents.earner();if(Re&&t.state.well<Ca(t.state)){const Xe=i.wellTop();Xe.y=.75;const Ee=Xe.clone().set(Re.actor.x,Re.actor.tall+.1,Re.actor.z);i.coins.fly(Ee,()=>Xe,.8,1.3,0,()=>i.fx.burst(Xe.x,.8,Xe.z,{n:3,color:["#ffd23f","#9fe3ff"],up:1.6,out:.6,size:.15}))}}Z-=W,Z<=0&&(Z=.12,C()),G+=W,G>5&&(G=0,t.save()),q(),o.update(W),e.update(W,document.hidden),Yy(r.open?3:1),n.render(W)}let $=performance.now(),ee=!1;const ne=W=>{requestAnimationFrame(ne);const z=Math.min(.05,(W-$)/1e3);$=W,!ee&&z>0&&ie(z)};requestAnimationFrame(ne);const be=()=>{t.save()};window.addEventListener("pagehide",be),document.addEventListener("visibilitychange",()=>{document.hidden&&(be(),e.hush()),$=performance.now()}),setTimeout(()=>{Eo.classList.add("gone"),setTimeout(()=>{Eo.remove(),window.__ready=!0},450)},Math.max(0,1300-(performance.now()-CM))),new URLSearchParams(location.search).has("test")&&(window.cats={game:t,world:i,stage:n,attraction:l,panels:r,hud:o,stick:h,decorator:u,ring:a,homeSpots:Ue,envs:Xn.map(W=>[W.id,W.x,W.z]),get bridges(){return i.lanes()},step:(W,z=1/30)=>{ee=!0;for(let te=0;te<Math.round(W/z);te++)ie(z)},run:()=>{ee=!1},now:()=>d})}LM();
