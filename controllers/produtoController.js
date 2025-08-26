import Produto from '../models/produto.js';

const produtoController = {

  listarProdutos: async (req, res) => {
    try {
      const produtos = await Produto.findAll();
      res.render('cardapio', { produtos }); 
    } catch (error) {
      console.error('Erro ao listar produtos:', error);
      res.status(500).send('Erro ao listar produtos');
    }
  },

  mostrarFormCriar: (req, res) => {
    res.render('produtoNovo'); 
  },

  criarProduto: async (req, res) => {
    const { nome, descricao, preco, imagem } = req.body;

    try {
      await Produto.create({ nome, descricao, preco, imagem });
      res.redirect('/cardapio'); 
    } catch (error) {
      console.error('Erro ao criar produto:', error);
      res.status(500).send('Erro ao criar produto');
    }
  },

  deletarProduto: async (req, res) => {
    const { id } = req.params;

    try {
      await Produto.destroy({ where: { id } });
      res.redirect('/cardapio');
    } catch (error) {
      console.error('Erro ao deletar produto:', error);
      res.status(500).send('Erro ao deletar produto');
    }
  },

  mostrarFormEditar: async (req, res) => {
    const { id } = req.params;

    try {
      const produto = await Produto.findByPk(id);
      if (!produto) {
        return res.status(404).send('Produto não encontrado');
      }
      res.render('edit_produto', { produto });
    } catch (error) {
      console.error('Erro ao buscar produto para editar:', error);
      res.status(500).send('Erro ao buscar produto');
    }
  },

  atualizarProduto: async (req, res) => {
    const { id } = req.params;
    const { nome, descricao, preco, imagem } = req.body;

    try {
      const produto = await Produto.findByPk(id);
      if (!produto) {
        return res.status(404).send('Produto não encontrado');
      }

      await produto.update({ nome, descricao, preco, imagem });
      res.redirect('/cardapio');
    } catch (error) {
      console.error('Erro ao atualizar produto:', error);
      res.status(500).send('Erro ao atualizar produto');
    }
  },
};

export default produtoController;
