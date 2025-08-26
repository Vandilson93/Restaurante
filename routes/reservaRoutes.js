import express from 'express';
import reservaController from '../controllers/reservaController.js';

const router = express.Router();

router.get('/new', reservaController.showForm);
router.post('/add', reservaController.addReserva);

export default router;

