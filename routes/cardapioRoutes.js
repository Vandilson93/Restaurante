import express from 'express';
import cardapioController from '../controllers/cardapioController.js';

const router = express.Router();

router.get('/', cardapioController.listCardapio);

router.get('/new', cardapioController.showNewForm);
router.post('/new', cardapioController.createProduto);

router.get('/edit/:id', cardapioController.showEditForm);
router.post('/edit/:id', cardapioController.updateProduto);

router.post('/delete/:id', cardapioController.deleteProduto);

export default router;

