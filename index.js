const express = require('express');
const app = express();
require('dotenv').config();

// Middleware para parsear JSON
app.use(express.json());

// Importar rutas
const postsRoutes = require('./routes/posts');
const autoresRoutes = require('./routes/autores');

// Usar rutas
app.use('/api/posts', postsRoutes);
app.use('/api/autores', autoresRoutes);

// Ruta de inicio
app.get('/', (req, res) => {
    res.json({ message: 'API Blog - Bienvenido' });
});

// Puerto del servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});
