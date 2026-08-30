import * as THREE from 'three';

// Generate procedural Earth texture with continents, oceans, and atmospheric details
export function createEarthTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Deep ocean background
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  oceanGrad.addColorStop(0, '#0a2342');
  oceanGrad.addColorStop(0.5, '#124578');
  oceanGrad.addColorStop(1, '#0a2342');
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Draw simplified continents (Eurasia, Africa, Americas, Australia, Antarctica)
  ctx.fillStyle = '#2d6a4f';
  
  // Asia / Europe / China & Hong Kong region
  ctx.beginPath();
  ctx.ellipse(680, 180, 160, 100, -0.2, 0, Math.PI * 2);
  ctx.fill();
  
  // Africa
  ctx.beginPath();
  ctx.ellipse(520, 270, 70, 110, 0.1, 0, Math.PI * 2);
  ctx.fill();

  // Americas
  ctx.beginPath();
  ctx.ellipse(260, 170, 80, 90, 0.4, 0, Math.PI * 2);
  ctx.ellipse(310, 320, 65, 100, 0.3, 0, Math.PI * 2);
  ctx.fill();

  // Australia
  ctx.beginPath();
  ctx.ellipse(820, 350, 60, 45, 0.1, 0, Math.PI * 2);
  ctx.fill();

  // Ice caps (North and South)
  ctx.fillStyle = '#e0f2fe';
  ctx.beginPath();
  ctx.ellipse(512, 15, 512, 35, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(512, 497, 512, 35, 0, 0, Math.PI * 2);
  ctx.fill();

  // Subtle clouds
  ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
  for (let i = 0; i < 40; i++) {
    const cx = (i * 37) % canvas.width;
    const cy = 60 + ((i * 43) % (canvas.height - 120));
    ctx.beginPath();
    ctx.arc(cx, cy, 20 + (i % 25), 0, Math.PI * 2);
    ctx.fill();
  }

  // Latitude / Longitude subtle grid lines
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.lineWidth = 1;
  for (let y = 64; y < canvas.height; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }
  for (let x = 64; x < canvas.width; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

// Generate procedural Moon texture with craters, lunar maria (月海), and dusty regolith
export function createMoonTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  // Moon base grayish regolith
  ctx.fillStyle = '#94a3b8';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Noise / grain
  const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imgData.data;
  for (let i = 0; i < data.length; i += 4) {
    const noise = (Math.random() - 0.5) * 45;
    data[i] = Math.min(255, Math.max(0, data[i] + noise));
    data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + noise));
    data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + noise));
  }
  ctx.putImageData(imgData, 0, 0);

  // Draw Dark Lunar Maria (月海：雨海、靜海、風暴洋等特徵)
  ctx.fillStyle = 'rgba(71, 85, 105, 0.65)';
  const maria = [
    { x: 180, y: 100, rx: 50, ry: 40 },
    { x: 230, y: 130, rx: 40, ry: 35 },
    { x: 130, y: 130, rx: 45, ry: 50 },
    { x: 320, y: 110, rx: 35, ry: 30 },
    { x: 200, y: 180, rx: 30, ry: 25 },
    { x: 380, y: 140, rx: 40, ry: 30 },
  ];

  maria.forEach((m) => {
    ctx.beginPath();
    ctx.ellipse(m.x, m.y, m.rx, m.ry, 0.2, 0, Math.PI * 2);
    ctx.fill();
  });

  // Draw bright impact craters with rim shadows
  for (let i = 0; i < 35; i++) {
    const cx = (i * 73 + 20) % canvas.width;
    const cy = 20 + ((i * 59) % (canvas.height - 40));
    const r = 3 + (i % 8);

    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(241, 245, 249, 0.7)';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx + 1, cy + 1, r * 0.7, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(51, 65, 85, 0.8)';
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

// Generate Sun glow / texture
export function createSunTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 128);
  grad.addColorStop(0, '#fffbeb');
  grad.addColorStop(0.3, '#fef08a');
  grad.addColorStop(0.6, '#f59e0b');
  grad.addColorStop(0.9, '#ea580c');
  grad.addColorStop(1, '#7c2d12');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}
