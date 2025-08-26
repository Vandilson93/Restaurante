import { Sequelize, sequelize } from '../config/db.js';

const Cardapio = sequelize.define('cardapio', {
  id: {
    type: Sequelize.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nome: {
    type: Sequelize.STRING,
    allowNull: false
  },
  descricao: {
    type: Sequelize.TEXT,
    allowNull: false
  },
  preco: {
    type: Sequelize.DECIMAL(10, 2),
    allowNull: false
  }
});

sequelize.sync({ force: false })
  .then(() => console.log('Tabela cardápio criada com sucesso!'))
  .catch(err => console.error('Erro ao criar tabela cardápio:', err));

export default Cardapio;
