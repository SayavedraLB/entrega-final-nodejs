import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import 'dotenv/config';

import authRouter from './src/routes/auth.routes.js';
import productsRouter from './src/routes/products.routes.js';
import { authentication } from './src/middlewares/authentication.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

app.get('/', (req, res) => {
  res.json({ message: 'API REST - Proyecto Final de Node.js en funcionamiento' });
});

app.use('/auth', authRouter);

app.use('/api', authentication, productsRouter);

app.use((req, res) => {
  res.status(404).json({ error: 404, message: 'Recurso no encontrado o ruta inexistente' });
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});