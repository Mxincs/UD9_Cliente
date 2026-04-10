// Obtenemos referencias a los elementos del DOM que vamos a necesitar
const btnUbicacion = document.getElementById('btn-ubicacion');
const mensajeUbicacion = document.getElementById('mensaje-ubicacion');
const reproductor = document.getElementById('reproductor');
const tituloReproductor = document.getElementById('titulo-reproductor');
const botonesPoi = document.querySelectorAll('.btn-reproducir');
const elementosPoi = document.querySelectorAll('.poi');

// Distancia en metros a partir de la cual consideramos que el usuario está cerca de un POI
const DISTANCIA_PROXIMIDAD = 200;


// Función que carga y reproduce el video de un POI
function reproducirVideo(videoSrc, nombrePoi) {

      // Mostramos el reproductor
    document.getElementById('reproductor-container').style.display = 'block';

    // Actualizamos el título del reproductor
    tituloReproductor.textContent = nombrePoi;

    // Asignamos el video al reproductor
    reproductor.src = videoSrc;

    // Cargamos y reproducimos el video
    reproductor.load();
    reproductor.play();

    // Hacemos scroll hasta el reproductor para que el usuario lo vea
    reproductor.scrollIntoView({ behavior: 'smooth' });
    }

    // Añadimos un evento a cada botón de reproducir
    botonesPoi.forEach(function(boton) {
    boton.addEventListener('click', function() {

        // Obtenemos el contenedor del POI que contiene este botón
        const poi = boton.closest('.poi');

        // Leemos el video y el nombre del POI desde sus atributos
        const videoSrc = poi.dataset.video;
        const nombrePoi = poi.querySelector('h2').textContent;

        // Reproducimos el video
        reproducirVideo(videoSrc, nombrePoi);
    });
});


// Función que calcula la distancia en metros entre dos coordenadas geográficas
function calcularDistancia(lat1, lon1, lat2, lon2) {

    // Radio de la Tierra en metros
    const radioTierra = 6371000;

    // Convertimos las coordenadas de grados a radianes
    const lat1Rad = lat1 * Math.PI / 180;
    const lat2Rad = lat2 * Math.PI / 180;
    const difLat = (lat2 - lat1) * Math.PI / 180;
    const difLon = (lon2 - lon1) * Math.PI / 180;

    // Fórmula de Haversine para calcular la distancia entre dos puntos
    const a = Math.sin(difLat / 2) * Math.sin(difLat / 2) +
                Math.cos(lat1Rad) * Math.cos(lat2Rad) *
                Math.sin(difLon / 2) * Math.sin(difLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    // Devolvemos la distancia en metros
    return radioTierra * c;
}


// Función que comprueba si el usuario está cerca de algún POI
function comprobarProximidad(latUsuario, lonUsuario) {

    // Recorremos todos los POI
    elementosPoi.forEach(function(poi) {

        // Obtenemos las coordenadas del POI
        const latPoi = parseFloat(poi.dataset.lat);
        const lonPoi = parseFloat(poi.dataset.lon);
        const nombrePoi = poi.querySelector('h2').textContent;

        // Calculamos la distancia entre el usuario y el POI
        const distancia = calcularDistancia(latUsuario, lonUsuario, latPoi, lonPoi);

        // Si está cerca añadimos la clase cercano y notificamos al usuario
        if (distancia <= DISTANCIA_PROXIMIDAD) {
        poi.classList.add('cercano');
        mensajeUbicacion.textContent = '¡Estás cerca de ' + nombrePoi + '! (' + Math.round(distancia) + ' metros)';
        mensajeUbicacion.style.color = '#27ae60';
        } else {
        poi.classList.remove('cercano');
        }
    });
}


// Función que se ejecuta cuando obtenemos la ubicación del usuario correctamente
function exito(posicion) {

    // Obtenemos las coordenadas del usuario
    const latUsuario = posicion.coords.latitude;
    const lonUsuario = posicion.coords.longitude;

    // Mostramos un mensaje con la ubicación obtenida
    mensajeUbicacion.textContent = 'Ubicación obtenida correctamente. Comprobando proximidad...';
    mensajeUbicacion.style.color = '#555';

    // Comprobamos si el usuario está cerca de algún POI
    comprobarProximidad(latUsuario, lonUsuario);
}

// Función que se ejecuta si hay algún error al obtener la ubicación
function error(err) {

    // Mostramos un mensaje según el tipo de error
    switch(err.code) {
        case err.PERMISSION_DENIED:
        mensajeUbicacion.textContent = 'Has denegado el permiso de geolocalización.';
        break;
        case err.POSITION_UNAVAILABLE:
        mensajeUbicacion.textContent = 'No se pudo obtener tu ubicación. Comprueba tu conexión.';
        break;
        case err.TIMEOUT:
        mensajeUbicacion.textContent = 'La solicitud de ubicación ha tardado demasiado.';
        break;
        default:
        mensajeUbicacion.textContent = 'Ha ocurrido un error desconocido.';
    }

    mensajeUbicacion.style.color = '#e74c3c';
}

// Evento del botón de geolocalización
btnUbicacion.addEventListener('click', function() {

    // Comprobamos si el navegador soporta geolocalización
    if ('geolocation' in navigator) {
        mensajeUbicacion.textContent = 'Obteniendo ubicación...';
        navigator.geolocation.getCurrentPosition(exito, error);
    } else {
        mensajeUbicacion.textContent = 'Tu navegador no soporta la geolocalización.';
        mensajeUbicacion.style.color = '#e74c3c';
    }
});