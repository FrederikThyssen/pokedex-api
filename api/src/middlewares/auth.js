import jwt from 'jsonwebtoken';


const authMiddleware = (req, res, next) => {
  // 1. Récupérer le header
  const authHeader = req.headers.authorization;
  
  // 2. Vérifier qu'il existe
  if (!authHeader) {
    return res.status(401).json({ message: 'Token manquant' });
  }
  
  // 3. Extraire le token (enlever "Bearer ")
  const token = authHeader.split(' ')[1];
  
  // 4. Vérifier le token avec try/catch
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;  // Ajoute les infos du user à req
    next();  // Continue vers le controller
  } catch (error) {
    return res.status(401).json({ message: 'Token invalide' });
  }
};

export default authMiddleware;