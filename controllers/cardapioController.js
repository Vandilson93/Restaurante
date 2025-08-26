import Produto from '../models/produto.js';

const cardapioController = {
  listCardapio: async (req, res) => {
    try {
      const produtos = await Produto.findAll();
      res.render('cardapio', {
        produtos: produtos.map(p => p.toJSON())
      });
    } catch (error) {
      console.error('Erro ao carregar cardápio:', error);
      res.status(500).send('Erro ao carregar cardápio');
    }
  },

  showNewForm: (req, res) => {
    res.render('produtoNovo', { produto: null });
  },

  createProduto: async (req, res) => {
    const { nome, descricao, preco } = req.body;
    try {
      if (!nome || !descricao || !preco) {
        return res.status(400).send('Todos os campos são obrigatórios.');
      }

      await Produto.create({ nome, descricao, preco });
      res.redirect('/cardapio');
    } catch (error) {
      console.error('Erro ao criar produto:', error);
      res.status(500).send('Erro ao criar produto');
    }
  },

  showEditForm: async (req, res) => {
    const { id } = req.params;
    try {
      const produto = await Produto.findByPk(id);

      if (!produto) {
        return res.status(404).send('Produto não encontrado');
      }

      res.render('edit_produto', { produto: produto.toJSON() });
    } catch (error) {
      console.error('Erro ao carregar produto para edição:', error);
      res.status(500).send('Erro ao carregar produto para edição');
    }
  },

  updateProduto: async (req, res) => {
    const { id } = req.params;
    const { nome, descricao, preco } = req.body;

    try {
      const produto = await Produto.findByPk(id);

      if (!produto) {
        return res.status(404).send('Produto não encontrado');
      }

      await produto.update({ nome, descricao, preco });
      res.redirect('/cardapio');
    } catch (error) {
      console.error('Erro ao atualizar produto:', error);
      res.status(500).send('Erro ao atualizar produto');
    }
  },

  deleteProduto: async (req, res) => {
    const { id } = req.params;
    try {
      const produto = await Produto.findByPk(id);

      if (!produto) {
        return res.status(404).send('Produto não encontrado');
      }

      await produto.destroy();
      res.redirect('/cardapio');
    } catch (error) {
      console.error('Erro ao deletar produto:', error);
      res.status(500).send('Erro ao deletar produto');
    }
  }
};

export default cardapioController;
