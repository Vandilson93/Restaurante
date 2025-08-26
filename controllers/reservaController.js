import Reserva from '../models/reserva.js';

const reservaController = {
  showForm: (req, res) => {
    res.render('reserva_form');
  },

  addReserva: async (req, res) => {
    try {
      const { nome, telefone, data, hora, pessoas } = req.body;
      await Reserva.create({ nome, telefone, data, hora, pessoas });
      res.render('mensagem', { mensagem: 'Reserva realizada com sucesso!' });
    } catch (error) {
      console.error(error);
      res.status(500).render('mensagem', { mensagem: 'Erro ao realizar reserva.' });
    }
  }
};

export default reservaController;
