# Guía Interactiva de Madrid

## Descripción
Aplicación web que permite explorar puntos de interés de Madrid de forma
interactiva. La aplicación detecta la ubicación del usuario y le notifica
cuando está cerca de algún punto de interés, ofreciendo contenido multimedia
asociado a cada lugar.

## Cómo ejecutar la aplicación
1. Abre la carpeta del proyecto en VS Code.
2. Instala la extensión Live Server si no la tienes.
3. Haz clic derecho en index.html y selecciona "Open with Live Server".
4. La aplicación se abrirá en el navegador automáticamente.
5. Pulsa "Detectar mi ubicación" y acepta el permiso de geolocalización.

## Puntos de Interés incluidos
- **Puerta del Sol**: El corazón de Madrid y el kilómetro cero de España.
- **Palacio Real**: La residencia oficial de la Familia Real española.
- **Fuente de Cibeles**: Uno de los símbolos más representativos de Madrid.

## Decisiones de diseño e implementación

### Reproductor multimedia
Se ha utilizado el elemento nativo HTML5 `<video>` para la reproducción de
contenido multimedia, sin depender de plugins externos. El reproductor permanece
oculto hasta que el usuario selecciona un punto de interés, mejorando así la
experiencia de usuario. Al pulsar el botón de reproducir, la página hace scroll
automáticamente hasta el reproductor.

### Geolocalización
Se ha utilizado la API de Geolocalización del navegador con el método
`getCurrentPosition`. Para calcular la distancia entre el usuario y cada POI
se ha utilizado la fórmula de Haversine, que es el método estándar para
calcular distancias entre dos puntos geográficos sobre la superficie de la
Tierra. La distancia de proximidad está fijada en 200 metros.

### Manejo de errores
Se han contemplado tres tipos de errores de geolocalización:

- Permiso denegado por el usuario.
- Ubicación no disponible.
- Timeout por tardanza en obtener la ubicación.

En cada caso se muestra un mensaje claro y descriptivo al usuario.

## Privacidad y seguridad en la geolocalización
El uso de la geolocalización en aplicaciones web plantea importantes
consideraciones de privacidad y seguridad:

- **Consentimiento del usuario**: Los navegadores modernos siempre solicitan
  permiso explícito al usuario antes de compartir su ubicación. Sin ese permiso
  la aplicación no puede acceder a sus coordenadas.

- **Protocolo seguro**: La API de Geolocalización solo funciona en conexiones
  HTTPS o en localhost. Esto evita que terceros intercepten los datos de
  ubicación del usuario.

- **Datos sensibles**: La ubicación es un dato personal muy sensible. En esta
  aplicación las coordenadas del usuario nunca se envían a ningún servidor
  ni se almacenan, todo el procesamiento se hace localmente en el navegador.

- **Minimización de datos**: Solo se solicita la ubicación cuando el usuario
  pulsa el botón expresamente, evitando peticiones innecesarias que consuman
  batería o expongan datos sin necesidad.

- **Legislación**: En Europa el tratamiento de datos de localización está
  regulado por el RGPD (Reglamento General de Protección de Datos), que obliga
  a informar al usuario de cómo se usan sus datos y a obtener su consentimiento.

## Enlace de repositorio a GitHub:

https://github.com/Mxincs/UD9_Cliente.git