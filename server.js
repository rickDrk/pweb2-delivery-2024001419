// Delivery Tracker — Exercício do Cap. 4.
// Este é o ponto de entrada. Ele deve APENAS configurar o app e montar as rotas.
// A regra de negócio fica no Service; o acesso a dados no Repository; a
// composição das dependências (injeção) fica no seu arquivo de rotas.
//
// Comece implementando as camadas em src/ (veja o README) e vá rodando o
// autograder: `npm run check` (com o servidor no ar) ou pela aba Actions no push.
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import expressLayouts from 'express-ejs-layouts';
import session from 'express-session';
import flash from 'connect-flash';
import methodOverride from 'method-override';
import { criarRotas } from './src/routes/index.js';

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src/views'));
app.use(expressLayouts);
app.set('layout', 'layouts/base');

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));

app.use(session({
  secret: 'pweb',
  resave: false,
  saveUninitialized: false,
}));
app.use(flash());

app.use((req, res, next) => {
  res.locals.mensagens = req.flash('sucesso');
  res.locals.errosFlash = req.flash('erro');
  next();
});

// Health check exigido pelo contrato de execução (não remova).
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

//redirect pra landing page
app.get('/', (req, res) => {res.redirect('/entregas');});

// TODO: monte aqui o roteador da sua API (composition root em src/routes):
// app.use('/api', criarRotas());
app.use('/', criarRotas());

//middleware de erro igual do material
app.use((erro, req, res, next) => {
  console.error(erro);

  const status = erro.status || 500;

  res.status(status).render('erro', {
    titulo: 'Erro',
    mensagem: status === 500
      ? 'Ocorreu um erro interno.'
      : erro.message
  });
});

// 404 para rotas não mapeadas (mantenha por último, antes do listen).
app.use((req, res) => res.status(404).render('erro', {
    titulo: 'recurso não encontrado', 
    mensagem:'recurso não existe'}));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Delivery Tracker rodando em http://localhost:${PORT}`));
