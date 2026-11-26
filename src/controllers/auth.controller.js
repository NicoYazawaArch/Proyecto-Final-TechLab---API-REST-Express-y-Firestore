import { loginService } from '../services/auth.service.js';

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: 'Datos incompletos',
        message: 'Debe proporcionar "email" y "password"'
      });
    }

    const token = await loginService(email, password);

    if (!token) {
      return res.status(401).json({
        error: 'Credenciales inválidas',
        message: 'El email o la contraseña son incorrectos'
      });
    }

    return res.status(200).json({
      message: 'Autenticación exitosa',
      tokenType: 'Bearer',
      token
    });
  } catch (error) {
    console.error('Error en login:', error);
    return res.status(500).json({
      error: 'Error del servidor',
      message: 'No se pudo procesar la autenticación'
    });
  }
};
