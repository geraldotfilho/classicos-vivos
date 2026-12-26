// Desenhos de apoio enquanto a pintura não chega. PINTADAS: o que já existe em ./pintura/
export const PINTADAS = ['chao'];
export function provisoria(n) {
    const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = c.height = 256; const f = (cor, d) => { x.fillStyle = cor; x.fill(new Path2D(d)); };
    if (n === 'areias') { c.width = c.height = 512; for (let k = 0; k < 9000; k++) { x.fillStyle = `rgba(${Math.random() < 0.5 ? '0,0,0' : '255,255,255'},.18)`; x.beginPath(); x.arc(Math.random() * 512, Math.random() * 512, 1 + Math.random() * 3, 0, 7); x.fill(); } }
    if (n === 'fundo') { const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#2a1d15'); g.addColorStop(1, '#5a4334'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); for (let k = 0; k < 7; k++) { x.fillStyle = ['#5d4636', '#4a3a30', '#6a5140'][k % 3]; x.fillRect(0, 30 + k * 30, 256, 14); } }
    if (n === 'trio') { [['#3e8a86', '#eee'], ['#b2483a', '#3a2a22'], ['#9fc0d8', '#c1532f']].forEach(([a, b], k) => { x.fillStyle = a; x.fillRect(24 + k * 74, 100 + (k === 1 ? 34 : 0), 56, 150); x.fillStyle = b; x.beginPath(); x.arc(52 + k * 74, 80 + (k === 1 ? 34 : 0), 30, 0, 7); x.fill(); }); }
    if (n === 'concha') { c.height = 190; f('#f0c9b0', 'M20 150 Q10 30 128 20 Q246 30 236 150 Q128 200 20 150Z'); x.strokeStyle = '#b97a63'; x.lineWidth = 8; for (const a of [60, 95, 128, 161, 196]) { x.beginPath(); x.moveTo(128, 178); x.lineTo(a, 34); x.stroke(); } }
    if (n === 'tatuzinho') { c.height = 150; f('#8a6a4a', 'M8 75 Q20 10 90 12 L200 40 Q250 60 250 75 Q250 90 200 110 L90 138 Q20 140 8 75Z'); x.strokeStyle = '#4d3624'; x.lineWidth = 6; for (let k = 0; k < 8; k++) { x.beginPath(); x.moveTo(98 + k * 17, 18 + k * 5); x.lineTo(98 + k * 17, 132 - k * 5); x.stroke(); } }
    if (n === 'peixe') { c.height = 116; x.strokeStyle = '#efe6d2'; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); x.moveTo(60, 58); x.lineTo(220, 58); x.stroke(); for (let k = 0; k < 7; k++) { x.beginPath(); x.moveTo(86 + k * 18, 58 - 38 + k * 4); x.lineTo(80 + k * 18, 58); x.lineTo(86 + k * 18, 58 + 38 - k * 4); x.stroke(); } f('#efe6d2', 'M4 58 Q30 12 66 24 V92 Q30 104 4 58Z M214 58 L250 20 V96Z'); }
    if (n === 'folha') { c.height = 114; x.strokeStyle = '#4f7a45'; x.lineWidth = 6; x.beginPath(); x.moveTo(6, 60); x.lineTo(250, 56); x.stroke(); for (let k = 0; k < 11; k++) for (const s of [-1, 1]) { x.save(); x.translate(26 + k * 20, 58); x.rotate(s * 1.1); x.fillStyle = '#5f8f52'; x.beginPath(); x.ellipse(24 - k * 1.2, 0, 24 - k * 1.4, 7, 0, 0, 7); x.fill(); x.restore(); } }
    return c;
}
