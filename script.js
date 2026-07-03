const $ = (q, scope=document) => scope.querySelector(q);
const $$ = (q, scope=document) => [...scope.querySelectorAll(q)];

function haptic(ms = 18){
  if('vibrate' in navigator) navigator.vibrate(ms);
}

function setActiveNav(){
  const page = location.pathname.split('/').pop() || 'index.html';
  $$('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if(href === page || (page === '' && href === 'index.html')) a.classList.add('active');
  });
}

function wireMenu(){
  const btn = $('.menu-btn');
  const links = $('.nav-links');
  if(!btn || !links) return;
  btn.addEventListener('click', () => { haptic(); links.classList.toggle('open'); });
}

function wireHaptics(){
  $$('a, button, input, textarea, select').forEach(el => {
    el.addEventListener('pointerdown', () => haptic(12), {passive:true});
  });
}

function wireForms(){
  $$('form[data-enhanced="true"]').forEach(form => {
    form.addEventListener('submit', e => {
      const required = $$('[required]', form);
      const bad = required.find(field => !field.value.trim());
      if(bad){
        e.preventDefault();
        haptic([30, 40, 30]);
        form.classList.add('shake');
        setTimeout(() => form.classList.remove('shake'), 300);
        bad.focus();
        return;
      }
      haptic(35);
      const notice = form.querySelector('.notice');
      if(notice) notice.classList.add('show');
    });
  });
}

function wireSupportChat(){
  const fab = $('.support-fab');
  const chat = $('.chat');
  const close = $('.chat-close');
  const input = $('#chatInput');
  const body = $('.chat-body');
  const send = $('#chatSend');
  if(!fab || !chat) return;
  fab.addEventListener('click', () => { haptic(); chat.classList.toggle('open'); });
  close?.addEventListener('click', () => { haptic(); chat.classList.remove('open'); });
  const addBubble = (text, user=false) => {
    const div = document.createElement('div');
    div.className = 'bubble' + (user ? ' user' : '');
    div.textContent = text;
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
  };
  const botReply = msg => {
    const lower = msg.toLowerCase();
    let reply = 'Thanks. For a faster response, send details through the support form or email designyourweb.official@gmail.com.';
    if(lower.includes('price') || lower.includes('cost')) reply = 'Our starter package begins at $499. Use the pricing page or contact form for an exact quote.';
    if(lower.includes('website')) reply = 'We can help with design, development, SEO setup, speed, security, and deployment.';
    if(lower.includes('login')) reply = 'A real secure login needs Cloudflare Access, Clerk, Supabase, Firebase, or a custom backend. This demo includes the UI and setup notes.';
    setTimeout(() => addBubble(reply), 450);
  };
  const sendMsg = () => {
    const msg = input?.value.trim();
    if(!msg) return;
    addBubble(msg, true);
    input.value = '';
    haptic();
    botReply(msg);
  };
  send?.addEventListener('click', sendMsg);
  input?.addEventListener('keydown', e => { if(e.key === 'Enter') sendMsg(); });
}

function wireDemoLogin(){
  const form = $('#loginForm');
  if(!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const email = $('#loginEmail').value.trim();
    const password = $('#loginPassword').value;
    const notice = $('.notice', form);
    if(!email || password.length < 8){
      haptic([30,40,30]);
      form.classList.add('shake');
      setTimeout(() => form.classList.remove('shake'), 300);
      notice.textContent = 'Use a valid email and at least 8 characters. This is a demo login only.';
      notice.classList.add('show');
      return;
    }
    sessionStorage.setItem('dyw_demo_user', email);
    haptic(35);
    location.href = 'dashboard.html';
  });
}

function protectDemoDashboard(){
  const dashboard = $('.dashboard-protected');
  if(!dashboard) return;
  const user = sessionStorage.getItem('dyw_demo_user');
  if(!user){ location.href = 'login.html'; return; }
  const el = $('#userEmail');
  if(el) el.textContent = user;
  $('#logoutBtn')?.addEventListener('click', () => {
    sessionStorage.removeItem('dyw_demo_user');
    haptic();
    location.href = 'login.html';
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setActiveNav(); wireMenu(); wireHaptics(); wireForms(); wireSupportChat(); wireDemoLogin(); protectDemoDashboard();
});
