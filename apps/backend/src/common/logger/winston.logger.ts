import { transports, format } from 'winston';
import { WinstonModule } from 'nest-winston';

const { combine, timestamp, printf, colorize, ms } = format;

const customFormat = printf(({ level, message, timestamp, context, ms }) => {
  return `${timestamp} [${context || 'App'}] ${level}: ${message}${ms ? ` ${ms}` : ''}`;
});

export const winstonLogger = WinstonModule.createLogger({
  transports: [
    new transports.Console({
      format: combine(colorize(), timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }), ms(), customFormat),
    }),
    new transports.File({
      filename: 'logs/error.log',
      level: 'error',
      format: combine(timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }), customFormat),
    }),
    new transports.File({
      filename: 'logs/combined.log',
      format: combine(timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }), customFormat),
    }),
  ],
});
