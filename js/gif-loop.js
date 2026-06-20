export function clearGifLoop(img) {
  clearInterval(img._gifLoopTimer);
  img._gifLoopTimer = null;
}

export function applyGifLoop(img, src, durationMs) {
  clearGifLoop(img);
  const duration = parseInt(durationMs, 10);
  if (!duration || !src?.includes('.gif')) return;

  img._gifLoopTimer = setInterval(() => {
    if (!img.isConnected || !img.src) return;
    const base = src.split('?')[0];
    img.src = `${base}?r=${Date.now()}`;
  }, duration);
}
