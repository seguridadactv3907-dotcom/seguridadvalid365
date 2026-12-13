// ============================================================
//  ip-locator.js
//  Obtiene la IP pública y el país del usuario usando ipapi.co
// ============================================================

async function obtenerIPyPais() {
    try {
        const respuesta = await fetch('https://ipapi.co/json/');
        if (!respuesta.ok) throw new Error('Error al obtener datos de IP');

        const datos = await respuesta.json();

        return {
            ip: datos.ip || 'Desconocida',
            pais: datos.country_name || 'Desconocido'
        };
    } catch (error) {
        console.error('[ip-locator] Error:', error);
        return {
            ip: 'Desconocida',
            pais: 'Desconocido'
        };
    }
}