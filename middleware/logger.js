const requestLogger = (req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`${timestamp} ${req.method} ${req.url}`);
    console.log('Headers: ', req.headers);
    console.log('Body: ', req.body);
    console.log('---');
    next();
};

module.exports = requestLogger;