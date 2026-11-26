import jwt from 'jsonwebtoken';

export const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    return res.status(401).json({
      error: 'No autorizado',
      message: 'Token de autenticación no proporcionado'
    });
  }

  const parts = authHeader.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') {
    return res.status(401).json({
      error: 'No autorizado',
      message: 'Formato de token inválido. Debe ser: Bearer <token>'
    });
  }

  const token = parts[1];

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({
        error: 'Acceso prohibido',
        message: 'Token inválido o expirado'
      });
    }

    req.user = decoded;
    next();
  });
};
