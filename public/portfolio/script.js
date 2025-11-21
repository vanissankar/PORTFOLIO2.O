// script.js — minimal behavior for the static pages

// handle contact form (simple client-side)
function handleContact(e){
  e.preventDefault();
  const status = document.getElementById('formStatus');
  if(!status) return false;
  status.textContent = 'Sending...';
  setTimeout(()=>{
    status.textContent = 'Message sent — thank you! (demo)';
    e.target.reset();
  }, 700);
  return false;
}

// highlight active nav link based on current file
document.addEventListener('DOMContentLoaded', ()=>{
  const navLinks = document.querySelectorAll('.top-nav .nav-link');
  const path = location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(a=>{
    const href = (a.getAttribute('href') || '').split('/').pop();
    if(href === path) a.classList.add('active');
  });
});
