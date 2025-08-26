import { DataTypes } from 'sequelize';
import { sequelize } from '../config/db.js';

const Produto = sequelize.define('Produto', {


  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nome: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  descricao: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  preco: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  imagem: {
    type: DataTypes.STRING, // URL ou caminho da imagem
    allowNull: true,
  },
}, {
  tableName: 'produtos',  // nome da tabela no banco
  timestamps: true,       // createdAt e updatedAt automáticos
});

export default Produto;
