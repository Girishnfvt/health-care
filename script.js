/* ═══════ JAVASCRIPT LOGIC ═══════ */
document.addEventListener('contextmenu',e=>{e.preventDefault();return false;});

(function(){
  const c=document.getElementById('loginParticles');
  if(!c) return;
  for(let i=0;i<20;i++){
    const p=document.createElement('div');p.className='lp';
    const s=2+Math.random()*4;
    p.style.cssText=`width:${s}px;height:${s}px;left:${Math.random()*100}%;bottom:-10px;background:rgba(212,169,68,.5);animation-duration:${12+Math.random()*18}s;`;
    c.appendChild(p);
  }
})();

function togPass(){
  const p=document.getElementById('lPass'),i=document.getElementById('togIcon');
  if(p.type==='password'){p.type='text';i.className='fas fa-eye-slash';}
  else{p.type='password';i.className='fas fa-eye';}
}

// 🔑 பாஸ்வேர்டை ஆன்லைனில் மாற்ற வேண்டுமென்றால் இங்கு மாற்றிவிட்டு GitHub-ல் அப்லோடு செய்யவும்
const ADMIN_PASSWORD = 'nfvt';

function doLogin(e){
  e.preventDefault();
  const u=document.getElementById('lUser').value.trim(),p=document.getElementById('lPass').value,er=document.getElementById('lcErr');
  if(p===ADMIN_PASSWORD){
    document.getElementById('hdrUser').textContent=u;
    document.getElementById('loginOverlay').classList.add('hidden');
    document.getElementById('appHeader').classList.add('show');
    er.classList.remove('show');
    document.getElementById('lUser').value='';document.getElementById('lPass').value='';
  }else{
    document.getElementById('lcErrText').textContent='Invalid password. Please try again.';
    er.classList.add('show');
  }
  return false;
}

function doLogout(){
  document.getElementById('loginOverlay').classList.remove('hidden');
  document.getElementById('appHeader').classList.remove('show');
}