import jwt from 'jsonwebtoken';

export const extractToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  let token = authHeader && authHeader.split(' ')[1];
  
  if (!token) {
    token = req.cookies?.token;
  }

  if (!token) {
    return res.status(401).json({
      "success": false,
      "error": "UNAUTHORIZED: token not found"
    });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, payload) => {
    if (err) {
      return res.status(403).json({
        "success": false,
        "error": "FORBIDDEN: invalid or expired JWT"
      });
    }

    req.user = payload;
    next();
  });
}
