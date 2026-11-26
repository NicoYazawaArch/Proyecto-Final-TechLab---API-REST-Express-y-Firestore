import jwt from 'jsonwebtoken';

export const loginService = async (email, password) => {
  const validEmail = process.env.ADMIN_EMAIL;
  const validPassword = process.env.ADMIN_PASSWORD;

  if (email !== validEmail || password !== validPassword) {
    return null;
  }

  const payload = {
    email,
    role: 'admin'
  };

  const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: '1h'
  });

  return token;
};
