// Logs method, URL, and timestamp for every incoming request
module.exports = function logger(req, res, next) {
  const time = new Date().toISOString();
  console.log(`[${time}] ${req.method} ${req.url}`);
  next();
};
