# Guardar el respaldo en el APK

«Exportar respaldo (JSON)» no guardaba nada en la app de Android y aun así
decía «Respaldo exportado»: el WebView ignora los enlaces con `download`, sin
error y sin aviso. `RespaldoPlugin.java` abre el «Guardar en…» de Android con el
nombre puesto y escribe el archivo donde la persona elija (Descargas, Drive…).
Lo llaman `exportData` (`js/09-inicio.js`) y el respaldo de emergencia de
`index.html`.

**Un APK sin esta pieza no se queda callado**: dice que no pudo guardar y
ofrece abrir Norata en el navegador, donde sí se descarga.

## Por qué no se arregla solo desde la página

Se comprobó en el emulador y en el código de Chromium (29 dic 2026): el WebView
no trae `navigator.share`, y su `showSaveFilePicker` existe pero se cancela
solo. Únicamente funciona en Android 17 o más **y** con un APK que apunte al
SDK 37 o más; el nuestro apunta al 36 y se instala desde Android 8.

## Cómo se pone

`armar-apk.ps1` ya lo incluye. A mano, dentro de la carpeta «Norata App
Android»: `node instalar-respaldo.js`, y se arma el APK como siempre. La copia
de `armar-apk.ps1` que vive en esa carpeta hay que cambiarla por la de aquí.

## Cómo se prueba

Ajustes → Mi almacenamiento → Exportar. Tres casos: guardar (sale «Respaldo
exportado» y el archivo está), cerrar la ventana sin elegir (no dice nada), y
guardar encima de un respaldo más largo (no puede quedar la cola del viejo).
Después, Importar con ese mismo archivo.
