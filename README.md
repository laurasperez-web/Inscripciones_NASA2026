# SpaceConnect Lite 🚀

Sistema de inscripción validada para **NASA Space Apps Challenge 2026**. Versión ligera, autónoma y fácil de integrar.

## 📋 Descripción

Esta es la versión **Lite** de SpaceConnect, diseñada para funcionar como un único archivo HTML (`spaceconnect-lite.html`) que no requiere instalación de dependencias, Node.js ni servidores complejos. Incluye integración nativa con **Google Sheets** y envío automático de **correos de confirmación**.

## 🛠️ Cómo empezar

1. Abre el archivo `spaceconnect-lite.html` directamente en cualquier navegador.
2. Sigue los pasos de configuración de la integración (abajo) para habilitar el guardado de datos.

## 🔗 Conexión a Google Sheets y Email (Paso a Paso)

Para que el formulario funcione al 100%, debes configurar el backend en Google Apps Script:

### 1. Preparar la Hoja de Cálculo
1. Ve a [Google Sheets](https://sheets.google.com) y crea una nueva hoja en blanco.
2. Cambia el nombre de la hoja (en la pestaña inferior) a `Asistencia`.
3. Crea una segunda pestaña haciendo clic en el `+` y cámbiale el nombre a `Internacionalización`.
   *Nota: Es muy importante que los nombres sean exactos, respetando tildes y mayúsculas.*

### 2. Configurar el Google Apps Script
1. En tu hoja de cálculo, ve al menú superior: **Extensiones > Apps Script**.
2. Se abrirá una nueva pestaña. Borra todo el código que aparezca por defecto.
3. Abre el archivo `apps-script.js` proporcionado en este proyecto, copia todo su contenido y pégalo en el editor de Apps Script.
4. Haz clic en el icono del disco (Guardar) y ponle un nombre (ej: "Backend SpaceConnect").

### 3. Implementar como Aplicación Web
1. Haz clic en el botón azul **Implementar > Nueva implementación**.
2. En el icono del engranaje, selecciona **Aplicación web**.
3. Configura los siguientes parámetros:
   - **Descripción**: "Backend SpaceConnect v1"
   - **Ejecutar como**: "Yo" (Tu cuenta de Google)
   - **Quién tiene acceso**: "Cualquier persona"
4. Haz clic en **Implementar**.
5. Google te pedirá **Autorizar el acceso**. Sigue los pasos y haz clic en "Permitir" (es posible que veas un aviso de "App no verificada", haz clic en *Configuración Avanzada > Ir a Backend SpaceConnect*).
6. Al finalizar, copia la **URL de la aplicación web** (la que termina en `/exec`).

### 4. Vincular con el Formulario
1. Abre el archivo `spaceconnect-lite.html` con un editor de texto (VS Code, Notepad++, etc.).
2. Busca la línea (alrededor de la 1108):
   ```javascript
   const APPS_SCRIPT_URL = 'PEGA_AQUI_TU_URL_DE_APPS_SCRIPT';
   ```
3. Reemplaza el texto entre comillas por la URL que copiaste en el paso anterior.
4. Guarda el archivo. ¡Listo! Ahora tu formulario está conectado.

## 📁 Estructura del Proyecto Lite

- `spaceconnect-lite.html`: Todo el HTML, CSS y JavaScript de la aplicación en un solo archivo.
- `apps-script.js`: Código fuente que debe pegarse en la consola de Google Apps Script.

## 🎨 Características Técnicas

- **Standalone**: No requiere `npm install` ni compilación.
- **Dual Sheet Logging**: Registra simultáneamente en las hojas de Asistencia e Internacionalización.
- **Auto-Email**: El backend envía un correo profesional de confirmación desde tu cuenta Gmail al participante inmediatamente después del registro.
- **Validación Robusta**: Impide el envío si faltan campos obligatorios o el email es inválido.

## 📄 Licencia

MIT License - Desarrollado para la comunidad UNAD y NASA Space Apps Challenge.
