document.getElementById('year').textContent = new Date().getFullYear();

const fallbackUserId = '1028237828506779668';

async function loadStatus() {
  try {
    const res = await fetch('/api/status');
    const data = await res.json();

    document.getElementById('avatar').src = data.avatar;
    document.getElementById('username').textContent = `@${data.username}#${data.discriminator}`;

    const badge = document.getElementById('status-badge');
    const statusText = document.getElementById('status-text');

    badge.className = 'status-badge offline';
    let text = '⚫ Hors ligne';

    switch(data.status) {
      case 'online':
        badge.className = 'status-badge online';
        text = '🟢 En ligne';
        break;
      case 'idle':
        badge.className = 'status-badge idle';
        text = '🌙 Inactif';
        break;
      case 'dnd':
        badge.className = 'status-badge dnd';
        text = '⛔ Ne pas déranger';
        break;
    }
    statusText.textContent = text;

    const discordLink = document.getElementById('discordLink');
    discordLink.href = data.discInvite || `https://discord.com/users/${fallbackUserId}`;

  } catch(err) {
    console.warn('Erreur API:', err);
    document.getElementById('status-text').textContent = '⚫ Hors ligne / API indisponible';
    document.getElementById('status-badge').className = 'status-badge offline';
  }
}

loadStatus();
setInterval(loadStatus, 10000);