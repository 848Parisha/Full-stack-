// Checks if Authorization header contains the correct Bearer token
module.exports = function auth(req, res, next) {
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    return res.status(401).json({ error: 'Missing Authorization header' });
  }

  const [type, token] = authHeader.split(' ');

  if (type !== 'Bearer' || token !== 'mysecrettoken') {
    return res.status(403).json({ error: 'Invalid or missing bearer token' });
  }

  next(); // token is valid, proceed to the route
};
