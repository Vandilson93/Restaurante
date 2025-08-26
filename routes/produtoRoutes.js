import express from 'express';
import produtoController from '../controllers/produtoController.js';

const router = express.Router();

router.get('/new', produtoController.mostrarFormCriar);
router.post('/new', produtoController.criarProduto);

router.get('/edit/:id', produtoController.mostrarFormEditar);
router.post('/edit/:id', produtoController.atualizarProduto);

router.post('/delete/:id', produtoController.deletarProduto);

export default router;
