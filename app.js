document.querySelectorAll('[data-menu-toggle]').forEach(button=>{
 const menu=document.getElementById(button.getAttribute('aria-controls'));
 button.addEventListener('click',()=>{const open=button.getAttribute('aria-expanded')!=='true';button.setAttribute('aria-expanded',String(open));menu.classList.toggle('is-open',open);button.textContent=open?'Cerrar':'Menú';});
 menu.querySelectorAll('a,button').forEach(item=>item.addEventListener('click',()=>{button.setAttribute('aria-expanded','false');menu.classList.remove('is-open');button.textContent='Menú';}));
});
document.querySelectorAll('[data-dialog]').forEach(button=>button.addEventListener('click',()=>document.getElementById(button.dataset.dialog).showModal()));
document.querySelectorAll('dialog').forEach(dialog=>{dialog.querySelectorAll('[data-close]').forEach(button=>button.addEventListener('click',()=>dialog.close()));dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});});
document.querySelectorAll('[data-guide-toggle]').forEach(button=>button.addEventListener('click',()=>{const guide=document.getElementById(button.getAttribute('aria-controls'));guide.hidden=!guide.hidden;button.setAttribute('aria-expanded',String(!guide.hidden));button.textContent=guide.hidden?'Ver cómo será la reserva':'Ocultar explicación';}));
