import { DataTypes } from 'sequelize';
import { sequelize } from '../../config/database.js';
import { CategoriaGastosModel } from './categoriaGasto.model.js';
import { periodoModel } from '../gestiones/periodo.model.js';

export const EgresosModel = sequelize.define(
  'Egresos',
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    categoria_egreso_id: { type: DataTypes.INTEGER, allowNull: false },
    numero_recibo: { type: DataTypes.INTEGER, allowNull: false },
    fecha: { type: DataTypes.DATEONLY, allowNull: false },
    periodo_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'periodos',
        key: 'id',
      },
      onDelete: 'RESTRICT',
      onUpdate: 'CASCADE',
    },
    concepto: { type: DataTypes.STRING, allowNull: false },
    monto: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    beneficiario: { type: DataTypes.STRING, allowNull: false },
    observaciones: { type: DataTypes.STRING, allowNull: false },
    estado: { type: DataTypes.BOOLEAN, defaultValue: true },
  },
  {
    tableName: 'egresos',
    timestamps: true,
  },
);

CategoriaGastosModel.hasMany(EgresosModel, {
  as: 'egresos',
  foreignKey: 'categoria_egreso_id',
});

EgresosModel.belongsTo(CategoriaGastosModel, {
  as: 'categoria',
  foreignKey: 'categoria_egreso_id',
});
//
periodoModel.hasMany(EgresosModel, {
  as: 'egresosPeriodo',
  foreignKey: 'periodo_id',
});
EgresosModel.belongsTo(periodoModel, {
  as: 'periodoEgreso',
  foreignKey: 'periodo_id',
});
