
/**
 * Mock Email Service for Instructor Flow
 */

// Helper to simulate delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const sendConfirmationEmail = async (email, fullName) => {
  await delay(500);
  console.log(`
    📧 SENDING EMAIL TO: ${email}
    SUBJECT: Hemos recibido tu solicitud para convertirte en instructor
    BODY:
    Hola ${fullName},
    
    Gracias por tu interés en unirte al equipo de instructores de Netcom Academy.
    Hemos recibido tu solicitud correctamente.
    
    Nuestro equipo revisará tu perfil y experiencia en las próximas 24-48 horas.
    
    Mientras tanto, te invitamos a repasar nuestras políticas de contenido y beneficios.
    
    Atentamente,
    El equipo de Netcom.
  `);
  return true;
};

export const sendApprovalEmail = async (email, fullName) => {
  await delay(500);
  console.log(`
    📧 SENDING EMAIL TO: ${email}
    SUBJECT: ¡Felicidades! Tu solicitud ha sido aprobada
    BODY:
    Hola ${fullName},
    
    ¡Nos complace informarte que tu solicitud para ser instructor ha sido APROBADA! 🎉
    
    Bienvenido al programa de instructores de Netcom. Ahora tienes acceso al panel de instructor
    donde podrás comenzar a crear y publicar tus cursos.
    
    Accede aquí: /admin/courses
    
    ¡Esperamos ver tu primer curso pronto!
    
    Atentamente,
    El equipo de Netcom.
  `);
  return true;
};

export const sendRejectionEmail = async (email, fullName, rejectionReason) => {
  await delay(500);
  console.log(`
    📧 SENDING EMAIL TO: ${email}
    SUBJECT: Actualización sobre tu solicitud de instructor
    BODY:
    Hola ${fullName},
    
    Gracias por tu interés en ser instructor.
    
    Después de revisar tu solicitud, lamentamos informarte que no podemos aceptarla en este momento.
    
    Razón: ${rejectionReason || 'No especificada'}
    
    Te animamos a seguir mejorando tu perfil y volver a aplicar en 30 días.
    
    Atentamente,
    El equipo de Netcom.
  `);
  return true;
};
