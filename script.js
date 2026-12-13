document.addEventListener('DOMContentLoaded', () => {
  const chatDock = document.getElementById('chat-dock');
  const chatHeader = document.getElementById('chat-header');
  const toggleChatBtn = document.getElementById('toggle-chat-btn');
  const closeChatBtn = document.getElementById('close-chat-btn');
  const reopenChatBtn = document.getElementById('reopen-chat-btn');

  // 1. Minimizar / Expandir ventana de mensajes al hacer clic en la cabecera
  chatHeader.addEventListener('click', (e) => {
    if (e.target === closeChatBtn) return;
    chatDock.classList.toggle('minimized');
  });

  // 2. Cerrar completamente la ventana de mensajes
  closeChatBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    chatDock.classList.add('hidden');
    reopenChatBtn.classList.remove('hidden');
  });

  // 3. Volver a abrir la ventana de mensajes
  reopenChatBtn.addEventListener('click', () => {
    chatDock.classList.remove('hidden', 'minimized');
    reopenChatBtn.classList.add('hidden');
  });

  // 4. Simular reproducción de mensajes de voz (Mariana y Mario)
  const audioButtons = document.querySelectorAll('.audio-btn');
  audioButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const isPlaying = btn.classList.contains('playing');
      const duration = btn.dataset.duration;

      // Detener cualquier otro audio activo
      audioButtons.forEach((other) => {
        other.classList.remove('playing');
        other.textContent = `▶ 🎤 Audio (${other.dataset.duration})`;
      });

      if (!isPlaying) {
        btn.classList.add('playing');
        btn.textContent = `⏸ Reproduciendo... (${duration})`;
      }
    });
  });

  // 5. Simular acción de llamar a Pepe
  const callPepeBtn = document.getElementById('call-pepe-btn');
  const pepeStatus = document.getElementById('pepe-status');
  let isCalling = false;

  callPepeBtn.addEventListener('click', () => {
    isCalling = !isCalling;
    if (isCalling) {
      callPepeBtn.classList.add('calling');
      callPepeBtn.textContent = '📵 Colgar';
      pepeStatus.textContent = 'Llamando a Pepe...';
    } else {
      callPepeBtn.classList.remove('calling');
      callPepeBtn.textContent = '📞 Llamar';
      pepeStatus.textContent = 'Consulta sobre envío';
    }
  });
});