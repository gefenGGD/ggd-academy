'use strict';
const menu=document.querySelector('.menu-toggle'), links=document.querySelector('#nav-links');
function closeMenu(){links.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','פתיחת תפריט')}
menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'סגירת תפריט':'פתיחת תפריט')});
links.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&links.classList.contains('open')){closeMenu();menu.focus()}});
const gallery=document.querySelector('#gallery-dialog'),full=document.querySelector('#gallery-full'),title=document.querySelector('#gallery-title');let lastPhoto;
document.querySelectorAll('.gallery-item').forEach(el=>el.addEventListener('click',()=>{lastPhoto=el;full.src=el.dataset.image;full.alt=el.querySelector('img').alt;title.textContent=el.dataset.title;gallery.showModal()}));
gallery.querySelector('.close-dialog').addEventListener('click',()=>gallery.close());
gallery.addEventListener('click',e=>{if(e.target===gallery)gallery.close()});
gallery.addEventListener('close',()=>{lastPhoto?.focus()});
const form=document.querySelector('#lead-form'),phone=document.querySelector('#phone'),nameInput=document.querySelector('#name');
form.querySelector('button[type=submit]').disabled=false;
phone.addEventListener('input',()=>phone.setCustomValidity(''));
nameInput.addEventListener('input',()=>nameInput.setCustomValidity(''));
form.addEventListener('submit',e=>{
 e.preventDefault();
 const name=nameInput.value.trim(), raw=phone.value.trim(),digits=raw.replace(/\D/g,'');
 if(!name){nameInput.setCustomValidity('יש להזין שם מלא');nameInput.reportValidity();return}
 if(!/^[+\d\s()-]+$/.test(raw)||digits.length<9||digits.length>15){phone.setCustomValidity('יש להזין מספר טלפון תקין');phone.reportValidity();return}
 const experience=document.querySelector('#experience').value;
 const msg='היי גפן, אשמח לפרטים על קורס GGD Academy.\nשם: '+name+'\nטלפון: '+raw+'\nניסיון: '+experience+'\nאשמח לשמוע על מועד המחזור הקרוב ותנאי ההרשמה.';
 const url='https://wa.me/972549207908?text='+encodeURIComponent(msg);
 document.querySelector('#form-message').textContent='ההודעה מוכנה. יש לאשר את שליחתה בוואטסאפ.';
 window.location.href=url;
});
