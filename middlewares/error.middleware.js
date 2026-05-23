exports.errorHandler = (err, req, res, next) => {
    console.error(`[ERROR] ${err.message}`);
    
    const status = err.statusCode || 500;
    const message = err.message || 'Внутренняя ошибка сервера ниггадяй';
  
    res.status(status).json({ success: false, message });
  };