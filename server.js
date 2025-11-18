require('dotenv').config(); // carga .env si existe
const express = require('express');
const cors = require('cors');

const app = express();

const corsOptions = {
  origin: process.env.CORS_ORIGIN || 'http://localhost:8081'
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// rutas base
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to bezkoder application.' });
});

// importar rutas
require('./app/routes/tutorial.routes')(app);

// sincronizar base de datos y levantar server
const db = require('./app/models');

const PORT = process.env.APP_PORT || 8080;

db.sequelize.sync()
  .then(() => {
    console.log('Synced database.');
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}.`);
    });
  })
  .catch(err => {
    console.error('Failed to sync db: ', err.message);
  });
