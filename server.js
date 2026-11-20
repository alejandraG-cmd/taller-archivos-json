require('dotenv').config();
const app = require('./src/app');
// const { inicializarDB } = require('./src/config/jsonDb');
// require('./src/config/sqliteDb');
const { initDB } = require('./src/config/mysqlDb');

const PORT = process.env.PORT || 3000;

const start = async () => {
  try {
    await initDB();
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Error al iniciar el servidor:', error.message);
    process.exit(1);
  }
};

start();
