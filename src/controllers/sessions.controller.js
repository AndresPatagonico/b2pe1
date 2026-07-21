export const getSessionStatus = (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Sessions router inicializado correctamente (Sin lógica de auth aún)'
  });
};