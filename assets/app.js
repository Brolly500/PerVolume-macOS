// The live panel in the hero: sliders follow the pointer, one app open at a time.
(() => {
  const panel = document.querySelector('.panel');
  if (!panel) return;

  const apps = Array.from(panel.querySelectorAll('.app'));

  const closeAll = () => {
    apps.forEach((app) => {
      app.classList.remove('is-open');
      app.querySelector('.app-controls').hidden = true;
      app.querySelector('.app-row').setAttribute('aria-expanded', 'false');
    });
  };

  apps.forEach((app) => {
    const row = app.querySelector('.app-row');
    const controls = app.querySelector('.app-controls');
    const vol = app.querySelector('input.vol');
    const bal = app.querySelector('input.bal');
    const label = app.querySelector('.app-pct');
    const balState = app.querySelector('.bal-state');

    const syncVolume = () => {
      label.textContent = vol.value + '%';
      vol.style.setProperty('--v', vol.value + '%');
    };

    const syncBalance = () => {
      const v = Number(bal.value);
      bal.style.setProperty('--v', (v + 100) / 2 + '%');
      balState.textContent = Math.abs(v) <= 3 ? 'Center' : v < 0 ? 'Left ' + -v + '%' : 'Right ' + v + '%';
    };

    syncVolume();
    syncBalance();
    vol.addEventListener('input', syncVolume);
    bal.addEventListener('input', syncBalance);

    row.addEventListener('click', () => {
      const wasOpen = !controls.hidden;
      closeAll();
      if (!wasOpen) {
        app.classList.add('is-open');
        controls.hidden = false;
        row.setAttribute('aria-expanded', 'true');
      }
    });
  });
})();
