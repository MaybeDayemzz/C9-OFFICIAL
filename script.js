const contactButton=document.getElementById('contactButton');
const contactInfo=document.getElementById('contactInfo');
function showContacts(){
  contactInfo.classList.add('show');
  contactButton.textContent='HIDE CONTACT INFORMATION';
}
function hideContacts(){
  contactInfo.classList.remove('show');
  contactButton.textContent='BOOK YOUR STAY / CONTACT US';
}
contactButton.addEventListener('click',()=>{
  if(contactInfo.classList.contains('show')) hideContacts();
  else {
    showContacts();
    setTimeout(()=>contactInfo.scrollIntoView({behavior:'smooth',block:'center'}),100);
  }
});
document.querySelectorAll('[data-contact]').forEach(btn=>{
  btn.addEventListener('click',()=>{
    showContacts();
    document.getElementById('contact').scrollIntoView({behavior:'smooth'});
  });
});
const sections=document.querySelectorAll('main section[id]');
const links=document.querySelectorAll('nav a');
window.addEventListener('scroll',()=>{
  let current='';
  sections.forEach(s=>{if(scrollY>=s.offsetTop-160) current=s.id;});
  links.forEach(l=>l.classList.toggle('active',l.getAttribute('href')==='#'+current));
});
