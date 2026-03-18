import pino from 'pino';

const isServer = typeof window === 'undefined';

export const logger = pino({
  level: process.env.LOG_LEVEL || 'info',
  ...(isServer && {
    transport: {
      target: 'pino-pretty',
      options: {
        colorize: true,
        translateTime: 'SYS:standard',
        ignore: 'pid,hostname',
      },
    },
  }),
});