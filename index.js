import express from 'express';
import { engine } from 'express-handlebars';
import cardapioRoutes from './routes/cardapioRoutes.js';
import reservaRoutes from './routes/reservaRoutes.js';
import faleRoutes from './routes/faleRoutes.js';
import produtoRoutes from './routes/produtoRoutes.js';

const app = express();

app.engine('handlebars', engine({ defaultLayout: 'main' }));
app.set('view engine', 'handlebars');
app.set('views', './views');

app.use(express.static('public')); 
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use('/cardapio', cardapioRoutes);
app.use('/reserva', reservaRoutes);
app.use('/fale', faleRoutes);
app.use('/produtos', produtoRoutes);

app.get('/', (req, res) => {
  res.render('home');
});


const PORT = process.env.PORT || 8081;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
