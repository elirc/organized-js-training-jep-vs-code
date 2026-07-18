import app from './app';

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════╗
║      Jeopardy API Server Started           ║
╠════════════════════════════════════════════╣
║  Port: ${PORT}                               ║
║  Environment: ${process.env.NODE_ENV || 'development'}              ║
║  Health: http://localhost:${PORT}/health      ║
╚════════════════════════════════════════════╝
  `);
});
