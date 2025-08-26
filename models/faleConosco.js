import { Sequelize, sequelize } from '../config/db.js';

const FaleConosco = sequelize.define('faleConosco', {
  id: {
    type: Sequelize.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nome: {
    type: Sequelize.STRING,
    allowNull: false
  },
  email: {
    type: Sequelize.STRING,
    allowNull: false
  },
  mensagem: {
    type: Sequelize.TEXT,
    allowNull: false
  }
});

sequelize.sync({ force: false })
  .then(() => console.log('Tabela faleConosco criada com sucesso!'))
  .catch(err => console.error('Erro ao criar tabela faleConosco:', err));

export default FaleConosco;
