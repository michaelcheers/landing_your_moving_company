(()=>{
const r='info'+String.fromCharCode(8270>>7)+location.hostname;
const e=document.getElementById('ob-email');
if(e){e.href='mailto:'+r;e.textContent=r;}
})();
