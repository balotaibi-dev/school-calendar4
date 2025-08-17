
document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.querySelectorAll('.tab');
  const weeks = document.querySelectorAll('[data-type="week"]');
  const events = document.querySelectorAll('[data-type="event"]');
  const search = document.querySelector('#search');

  function setTab(key){
    tabs.forEach(t => t.classList.toggle('active', t.dataset.key===key));
    if(key==='weeks'){
      document.querySelector('#weeks-section').style.display='block';
      document.querySelector('#events-section').style.display='none';
    }else{
      document.querySelector('#weeks-section').style.display='none';
      document.querySelector('#events-section').style.display='block';
    }
  }
  tabs.forEach(t=> t.addEventListener('click', ()=> setTab(t.dataset.key)));
  setTab('weeks');

  // Search filter over text content
  function filterAll(q){
    q = q.trim();
    const all = [...weeks, ...events];
    all.forEach(el=>{
      const text = el.textContent;
      el.style.display = text.includes(q) ? '' : 'none';
    });
  }
  search.addEventListener('input', e=> filterAll(e.target.value));

  // PDF: we rely on browser's print to save as PDF (works on all devices)
  document.querySelector('#btn-print').addEventListener('click', ()=> window.print());
});
