document.addEventListener('DOMContentLoaded', function () {
  const openBtns = document.querySelectorAll('.open-reservation');
  const modal = document.getElementById('chatModal');
  const closeBtn = document.getElementById('closeModal');

  openBtns.forEach(b => b.addEventListener('click', () => modal.classList.remove('hidden')));
  closeBtn?.addEventListener('click', () => modal.classList.add('hidden'));

  const sendBtn = document.getElementById('sendChat');
  const input = document.getElementById('chatInput');
  const messages = document.getElementById('messages');

  function sendMessage() {
    const val = input.value.trim();
    if (!val) return;
    const el = document.createElement('div');
    el.className = 'msg msg-right';
    el.style.textAlign = 'right';
    el.innerHTML = `<div class="msg" style="background:#3D0E15;color:#fff;border-radius:.6rem .6rem .3rem .6rem; display:inline-block;">${val}</div>`;
    messages.appendChild(el);
    input.value = '';
    messages.scrollTop = messages.scrollHeight;
  }

  sendBtn?.addEventListener('click', sendMessage);
  input?.addEventListener('keydown', (e) => { if (e.key === 'Enter') sendMessage(); });
});