/**
 * Global error handler – always returns JSON.
 * Must be the last app.use() in app.js.
 */
function errorHandler(err, req, res, next) {  // eslint-disable-line no-unused-vars
  const status  = err.statusCode || err.status || 500;
  const message = err.message || 'Internal server error';

  // Log full error in development
  if (process.env.NODE_ENV !== 'production') {
    console.error(`[${req.method}] ${req.originalUrl} →`, err);
  }

  res.status(status).json({
    success: false,
    message,
    ...(process.env.NODE_ENV !== 'production' && { stack: err.stack }),
  });
}

module.exports = errorHandler;
