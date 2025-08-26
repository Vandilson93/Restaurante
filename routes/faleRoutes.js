import express from 'express';
import faleController from '../controllers/faleController.js';

const router = express.Router();

router.get('/new', faleController.showForm);
router.post('/add', faleController.addMensagem);

export default router;
