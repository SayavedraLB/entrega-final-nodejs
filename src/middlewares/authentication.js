import jwt from 'jsonwebtoken'; 
import 'dotenv/config'; 

const secret_key = process.env.JWT_SECRET_KEY; 

export const authentication = (req, res, next) => { 
    const authHeader = req.headers['authorization']; 
    if (!authHeader) { 
        return res.status(401).json({ message: 'Token no proporcionado. Acceso denegado (401).' }); 
    } 
    
    const token = authHeader.split(' ')[1]; 
    if (!token) { 
        return res.status(401).json({ message: 'Formato de token inválido (401).' }); 
    } 
    
    jwt.verify(token, secret_key, (err, user) => { 
        if (err) { 
            return res.status(403).json({ message: 'Token inválido o expirado (403).' }); 
        } 
        req.user = user; 
        next(); 
    }); 
};