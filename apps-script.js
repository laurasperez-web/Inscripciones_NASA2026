/**
 * SpaceConnect – Google Apps Script Backend
 * ==========================================
 * INSTRUCCIONES DE INSTALACIÓN:
 *
 * 1. Abre tu Google Sheet en https://sheets.google.com
 * 2. Crea DOS hojas con estos nombres exactos:
 *      - "Asistencia"
 *      - "Internacionalización"
 * 3. Ve a Extensiones → Apps Script
 * 4. Borra el contenido existente y pega TODO este archivo
 * 5. Guarda (Ctrl+S)
 * 6. Haz clic en "Implementar" → "Nueva implementación"
 *      - Tipo: "Aplicación web"
 *      - Ejecutar como: "Yo (tu cuenta)"
 *      - Acceso: "Cualquier persona"
 * 7. Haz clic en "Implementar" y autoriza los permisos
 * 8. Copia la URL generada ("URL de la aplicación web")
 * 9. En spaceconnect-lite.html, reemplaza el valor de APPS_SCRIPT_URL
 *    con esa URL
 *
 * ¡Listo! Cada inscripción llenará ambas hojas y enviará un correo.
 */

// Cabeceras de cada hoja (se crean automáticamente si faltan)
const HEADERS_ASISTENCIA = [
  'Fecha y hora',
  'Documento de identidad',
  'Nombre y apellidos',
  'Institución',
  'Estamento',
  'Cargo / Ocupación',
  'Correo electrónico',
  'Teléfono'
];

const HEADERS_INTERNACIONALIZACION = [
  'Fecha y hora',
  '1. Autorización datos',
  '2. Nombre completo',
  '3. Tipo de documento',
  '4. Número de documento',
  '5. Tipo de participante',
  '6. Nacionalidad',
  '7. Institución de origen',
  '8. País de la institución',
  '9. Programa académico',
  '10. Zona UNAD',
  '11. Centro UNAD',
  '12. Grupo de investigación / semillero',
  'Modalidad',
  'Usuario NASA',
  'Área de interés',
  'Nombre del equipo'
];

/**
 * Punto de entrada POST – recibe los datos del formulario HTML
 */
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const now = new Date().toLocaleString('es-CO', { timeZone: 'America/Bogota' });

    const ss = SpreadsheetApp.getActiveSpreadsheet();

    // --- Hoja Asistencia ---
    writeRow(ss, 'Asistencia', HEADERS_ASISTENCIA, [
      now,
      data.documento        || '',
      data.nombre           || '',
      data.institucion      || '',
      data.estamento        || '',
      data.cargo            || '',
      data.correo           || '',
      data.telefono         || ''
    ]);

    // --- Hoja Internacionalización ---
    writeRow(ss, 'Internacionalización', HEADERS_INTERNACIONALIZACION, [
      now,
      'Sí',                              // autorización aceptada (campo 1)
      data.nombre           || '',
      data.tipoDocumento    || '',
      data.documento        || '',
      data.tipoParticipante || '',
      data.nacionalidad     || '',
      data.institucion      || '',
      data.paisInstitucion  || '',
      data.programa         || '',
      data.zonaUnad         || '',
      data.centroUnad       || '',
      data.grupoInvestigacion || '',
      data.modalidad        || '',
      data.usuarioNasa      || '',
      data.areaInteres      || '',
      data.equipo           || ''
    ]);

    // --- Envío de correo de confirmación ---
    if (data.correo) {
      sendConfirmationEmail(data, now);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Escribe una fila en la hoja indicada, creando cabeceras si es la primera vez.
 */
function writeRow(ss, sheetName, headers, rowData) {
  let sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  }
  // Si la hoja está vacía, escribir cabeceras
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    // Estilo de cabecera
    const hRange = sheet.getRange(1, 1, 1, headers.length);
    hRange.setFontWeight('bold');
    hRange.setBackground('#1a73e8');
    hRange.setFontColor('#ffffff');
    sheet.setFrozenRows(1);
  }
  sheet.appendRow(rowData);
}

/**
 * Envía el correo de confirmación al participante.
 */
function sendConfirmationEmail(data, fecha) {
  const subject = '✅ Confirmación de inscripción – NASA Space Apps Challenge 2026';

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #1a1a2e;">
      <div style="background: linear-gradient(135deg, #1a237e, #283593); padding: 32px; text-align: center; border-radius: 12px 12px 0 0;">
        <h1 style="color: #ffffff; margin: 0; font-size: 24px;">🚀 SpaceConnect</h1>
        <p style="color: #90caf9; margin: 8px 0 0;">NASA Space Apps Challenge 2026</p>
      </div>

      <div style="background: #f8f9fa; padding: 32px; border: 1px solid #e0e0e0;">
        <h2 style="color: #1a237e;">¡Inscripción recibida!</h2>
        <p>Hola <strong>${data.nombre || 'Participante'}</strong>,</p>
        <p>Tu inscripción al NASA Space Apps Challenge 2026 ha sido recibida exitosamente. A continuación encontrarás el resumen de tu registro:</p>

        <table style="width: 100%; border-collapse: collapse; margin: 24px 0; font-size: 14px;">
          <tr style="background: #e8eaf6;">
            <td style="padding: 10px 14px; font-weight: bold; color: #3949ab; width: 40%;">Fecha de registro</td>
            <td style="padding: 10px 14px;">${fecha}</td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; font-weight: bold; color: #3949ab;">Nombre completo</td>
            <td style="padding: 10px 14px;">${data.nombre || '–'}</td>
          </tr>
          <tr style="background: #e8eaf6;">
            <td style="padding: 10px 14px; font-weight: bold; color: #3949ab;">Documento</td>
            <td style="padding: 10px 14px;">${data.tipoDocumento || '–'} ${data.documento || ''}</td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; font-weight: bold; color: #3949ab;">Institución</td>
            <td style="padding: 10px 14px;">${data.institucion || '–'}</td>
          </tr>
          <tr style="background: #e8eaf6;">
            <td style="padding: 10px 14px; font-weight: bold; color: #3949ab;">Estamento / Cargo</td>
            <td style="padding: 10px 14px;">${data.estamento || '–'} – ${data.cargo || '–'}</td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; font-weight: bold; color: #3949ab;">Correo electrónico</td>
            <td style="padding: 10px 14px;">${data.correo || '–'}</td>
          </tr>
          <tr style="background: #e8eaf6;">
            <td style="padding: 10px 14px; font-weight: bold; color: #3949ab;">Teléfono</td>
            <td style="padding: 10px 14px;">${data.telefono || '–'}</td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; font-weight: bold; color: #3949ab;">Programa académico</td>
            <td style="padding: 10px 14px;">${data.programa || '–'}</td>
          </tr>
          <tr style="background: #e8eaf6;">
            <td style="padding: 10px 14px; font-weight: bold; color: #3949ab;">Modalidad</td>
            <td style="padding: 10px 14px;">${data.modalidad || '–'}</td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; font-weight: bold; color: #3949ab;">Usuario NASA</td>
            <td style="padding: 10px 14px;">${data.usuarioNasa || '–'}</td>
          </tr>
          <tr style="background: #e8eaf6;">
            <td style="padding: 10px 14px; font-weight: bold; color: #3949ab;">Nombre del equipo</td>
            <td style="padding: 10px 14px;">${data.equipo || '–'}</td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; font-weight: bold; color: #3949ab;">Área de interés</td>
            <td style="padding: 10px 14px;">${data.areaInteres || '–'}</td>
          </tr>
        </table>

        <div style="background: #e8f5e9; border-left: 4px solid #43a047; padding: 16px; border-radius: 4px; margin: 24px 0;">
          <strong style="color: #2e7d32;">Próximos pasos:</strong>
          <ol style="margin: 8px 0 0; padding-left: 20px; color: #1b5e20;">
            <li>Tu coordinador institucional revisará tu solicitud en las próximas <strong>48 horas</strong>.</li>
            <li>Recibirás un correo de confirmación final una vez aprobada.</li>
            <li>¡Prepárate para el evento! <strong>6 y 7 de octubre de 2026.</strong></li>
          </ol>
        </div>

        <p style="color: #757575; font-size: 13px;">Si tienes alguna pregunta, responde a este correo o contacta a tu coordinador institucional.</p>
      </div>

      <div style="background: #1a237e; padding: 16px; text-align: center; border-radius: 0 0 12px 12px;">
        <p style="color: #90caf9; margin: 0; font-size: 12px;">SpaceConnect · NASA Space Apps Challenge 2026 · UNAD</p>
      </div>
    </div>
  `;

  GmailApp.sendEmail(data.correo, subject, '', { htmlBody: htmlBody });
}

/**
 * Función de prueba – ejecútala desde el editor de Apps Script
 * para verificar que todo funciona sin necesitar el formulario.
 */
function testDoPost() {
  const mockData = {
    documento: '1234567890',
    nombre: 'Juan Pérez García',
    institucion: 'Universidad Nacional Abierta y a Distancia - UNAD',
    estamento: 'Estudiante',
    cargo: 'Estudiante de Ingeniería de Sistemas',
    correo: Session.getActiveUser().getEmail(), // tu propio correo para la prueba
    telefono: '3001234567',
    tipoDocumento: 'Cédula de ciudadanía',
    tipoParticipante: 'Estudiante',
    nacionalidad: 'Colombia',
    paisInstitucion: 'Colombia',
    programa: 'Ingeniería de Sistemas',
    zonaUnad: 'Zona Centro Bogotá-Cundinamarca',
    centroUnad: 'CEAD Bogotá José Acevedo y Gómez',
    grupoInvestigacion: 'Semillero SpaceTech UNAD',
    modalidad: 'Presencial',
    usuarioNasa: 'juan.perez2026',
    areaInteres: 'Inteligencia Artificial',
    equipo: 'Los Innovadores Espaciales'
  };

  const mockEvent = {
    postData: { contents: JSON.stringify(mockData) }
  };

  const result = doPost(mockEvent);
  Logger.log(result.getContent());
}
