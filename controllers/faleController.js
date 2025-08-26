import FaleConosco from '../models/faleConosco.js';

const faleController = {
  showForm: (req, res) => {
    res.render('fale_form');
  },

  addMensagem: async (req, res) => {
    try {
      const { nome, email, mensagem } = req.body;
      await FaleConosco.create({ nome, email, mensagem });
      res.render('mensagem', { mensagem: 'Mensagem enviada com sucesso!' });
    } catch (error) {
      console.error(error);
      res.status(500).render('mensagem', { mensagem: 'Erro ao enviar mensagem.' });
    }
  }
};

export default faleController;
