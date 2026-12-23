function errorHandler(err, req, res, next) {
  console.error(err);

  // Битый JSON от express.json()
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'Malformed JSON payload',
    });
  }

  const status = err.statusCode || err.status || 500;
  res.status(status).json({
    error: status === 500 ? 'Internal Server Error' : err.name || 'Error',
    message: status === 500 ? 'Something went wrong on the server' : err.message,
  });
}

module.exports = errorHandler;