const LOG_API_URL = `${process.env.NEXT_PUBLIC_API_URL || '/api'}/auth/client-log`;

export const reportarEvento = async (message: string, level: string = 'Information', user: string = 'FRONTEND') => {
  try {
    await fetch(LOG_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, level, user }),
    });
  } catch (error) {
    console.log('Servidor fuera de alcance para logs');
  }
};