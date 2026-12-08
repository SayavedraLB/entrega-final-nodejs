import { generateToken } from '../utils/token-generator.js'; 

const default_user = { 
    id: 1, 
    email: 'user@email.com', 
    password: 'strongPass123' 
}; 

export async function login(req, res) { 
    try { 
        const { email, password } = req.body; 
        if (!email || !password) { 
            return res.status(400).json({ message: 'Debes proporcionar email y contraseña (400).' }); 
        } 
        
        if (email === default_user.email && password === default_user.password) {
             const token = generateToken(default_user); 
             return res.status(200).json({ 
                message: 'Autenticación exitosa', 
                token: token 
            }); 
        } else { 
            return res.status(401).json({ message: 'Credenciales inválidas (401).' }); 
        } 
    } catch (error) { 
        return res.status(500).json({ message: 'Error interno en el servidor.', error: error.message }); 
    } 
}