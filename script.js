const hero=document.querySelector('.hero');
hero?.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();hero.style.setProperty('--x',`${((e.clientX-r.left)/r.width-.5)*22}px`);hero.style.setProperty('--y',`${((e.clientY-r.top)/r.height-.5)*-16}px`)});
const observer=new IntersectionObserver(entries=>entries.forEach(e=>e.isIntersecting&&e.target.classList.add('visible')),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
