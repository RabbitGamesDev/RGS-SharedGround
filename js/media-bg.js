(() => {
  const imgEl = document.getElementById('bg-media-img');
  const vidEl = document.getElementById('bg-media-video');
  let objectUrl = null;

  function revoke() { if (objectUrl) { URL.revokeObjectURL(objectUrl); objectUrl = null; } }
  function hideMedia() { imgEl.hidden = true; vidEl.hidden = true; vidEl.pause(); }

  async function applyBackground(src) {
    const trimmed = String(src || '').trim();
    revoke();
    if (!trimmed) { hideMedia(); return; }

    let resolved = trimmed;
    let isVideo = /\.(mp4|webm|ogg|mov)(\?|#|$)/i.test(trimmed) || trimmed.startsWith('data:video/');

    if (trimmed.startsWith('idb:')) {
      const rec = await window.RGSVault.getBackgroundBlob(trimmed.slice(4));
      if (!rec?.blob) { hideMedia(); return; }
      objectUrl = URL.createObjectURL(rec.blob);
      resolved = objectUrl;
      isVideo = String(rec.mime || rec.blob.type || '').startsWith('video/');
    }

    imgEl.onerror = () => hideMedia();
    vidEl.onerror = () => hideMedia();

    if (isVideo) {
      imgEl.hidden = true; vidEl.src = resolved; vidEl.hidden = false;
      if (document.visibilityState === 'visible') vidEl.play().catch(() => hideMedia());
    } else {
      vidEl.hidden = true; vidEl.pause(); imgEl.src = resolved; imgEl.hidden = false;
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (vidEl.hidden) return;
    document.visibilityState === 'hidden' ? vidEl.pause() : vidEl.play().catch(() => {});
  });

  window.RGSMediaBG = { applyBackground };
})();