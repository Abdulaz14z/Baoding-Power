function isNearBlack(data, i, threshold) {
  const r = data[i];
  const g = data[i + 1];
  const b = data[i + 2];
  return r <= threshold && g <= threshold && b <= threshold;
}

/** Removes dark background connected to image edges (keeps logo interior). */
export async function removeDarkBackground(imgEl, threshold = 42) {
  try {
    await imgEl.decode();
    const w = imgEl.naturalWidth;
    const h = imgEl.naturalHeight;
    if (!w || !h) return;

    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    ctx.drawImage(imgEl, 0, 0, w, h);
    const imageData = ctx.getImageData(0, 0, w, h);
    const d = imageData.data;
    const visited = new Uint8Array(w * h);
    const queue = [];

    const seed = (x, y) => {
      const p = y * w + x;
      if (visited[p]) return;
      const i = p * 4;
      if (!isNearBlack(d, i, threshold)) return;
      visited[p] = 1;
      queue.push(x, y);
    };

    for (let x = 0; x < w; x++) {
      seed(x, 0);
      seed(x, h - 1);
    }
    for (let y = 0; y < h; y++) {
      seed(0, y);
      seed(w - 1, y);
    }

    let head = 0;
    while (head < queue.length) {
      const x = queue[head];
      const y = queue[head + 1];
      head += 2;

      const p = y * w + x;
      const i = p * 4;
      d[i + 3] = 0;

      if (x > 0) seed(x - 1, y);
      if (x < w - 1) seed(x + 1, y);
      if (y > 0) seed(x, y - 1);
      if (y < h - 1) seed(x, y + 1);
    }

    ctx.putImageData(imageData, 0, 0);
    imgEl.src = canvas.toDataURL("image/png");
  } catch {
    // keep original
  }
}
