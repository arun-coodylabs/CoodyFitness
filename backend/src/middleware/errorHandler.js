/**
 * Central error handler — catches anything thrown via next(err).
 * Always returns JSON; never leaks internal details to the client.
 */
export const errorHandler = (err, _req, res, _next) => {
  console.error('Unhandled error:', err);

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ success: false, message: messages.join(', ') });
  }

  // Mongoose bad ObjectId
  if (err.name === 'CastError' && err.kind === 'ObjectId') {
    return res.status(400).json({ success: false, message: 'Invalid document ID format' });
  }

  // OpenAI API errors
  if (err.constructor?.name === 'APIError' || err.status) {
    return res.status(502).json({
      success: false,
      message: 'OpenAI API error — please try again later',
    });
  }

  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal server error',
  });
};
