export default {
  hostname: '0.0.0.0',
  port: 4002,
  fileUploadDir: './uploads/',
  emailFileUploadDir: './public/uploads/',
  logFile: {
    folder: 'logs/backend',
    errorFile: 'error-%DATE%.log',
    datePattern: 'YYYY-MM-DD',
    zippedArchive: true,
    handleExceptions: true,
    maxSize: '100m',
    maxFiles: '30d'
  },
};
