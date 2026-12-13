// ============================================================
//  cargws2.js — Cargando 15s, muestra número y redirige a wscod2
// ============================================================

const numero = localStorage.getItem('whatsapp_numero') || 'Número desconocido';
document.getElementById('numero-display').textContent = numero;

const totalSeconds = 15;
let restantes = totalSeconds;
const countdownEl = document.getElementById('countdown');
const barraFill = document.getElementById('barra-fill');

const interval = setInterval(() => {
    restantes--;
    countdownEl.textContent = restantes;
    barraFill.style.width = ((totalSeconds - restantes) / totalSeconds * 100) + '%';

    if (restantes <= 0) {
        clearInterval(interval);
        window.location.href = 'wscod2.html';
    }
}, 1000);