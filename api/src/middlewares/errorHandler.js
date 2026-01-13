import { StatusCodes } from 'http-status-codes';

const errorHandler = (err, req, res, next) => {
  console.error('❌ Erreur:', err);

  // Erreur Sequelize
  if (err.name === 'SequelizeValidationError' || err.name === 'SequelizeUniqueConstraintError') {
    return res.status(StatusCodes.BAD_REQUEST).json({
      message: err.errors[0].message
    });
  }

  // Erreur JWT
  if (err.name === 'JsonWebTokenError') {
    return res.status(StatusCodes.UNAUTHORIZED).json({
      message: 'Token invalide'
    });
  }

  // Erreur générique
  res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
    message: 'Une erreur est survenue'
  });
};

export default errorHandler;