import { EgresosModel } from '../../../models/egresos/egresos.model.js';
import { CategoriaGastosModel } from '../../../models/egresos/categoriaGasto.model.js';
import { col } from 'sequelize';
import { periodoModel } from '../../../models/gestiones/periodo.model.js';
import { fechaBonita } from '../../../utils/funciones.js';

export class EgresosRespository {
  static async getAll() {
    const data = await EgresosModel.findAll({
      attributes: [
        'id',
        'fecha',
        'numero_recibo',
        [col('categoria.nombre_gasto'), 'nombre_gasto'],
        'beneficiario',
        'concepto',
        'monto',
        'observaciones',
        'estado',
      ],
      include: [
        {
          model: CategoriaGastosModel,
          as: 'categoria',
          attributes: [],
        },
      ],
      raw: true,
    });
    return data.map((row) => ({
      ...row,
      fecha: fechaBonita(row.fecha),
    }));
  }
  static async getById({ id }) {
    const data = await EgresosModel.findByPk(id, {
      attributes: [
        'categoria_egreso_id',
        'fecha',
        'concepto',
        'monto',
        'beneficiario',
        'observaciones',
        'periodo_id',
      ],
      raw: true,
    });
    return !data ? null : data;
  }
  static async getUltimoEgreso() {
    const data = await EgresosModel.findOne({
      order: [['fecha', 'DESC']],
      raw: true,
    });
    return data;
  }
  static async create({ payload, transaction = null }) {
    const cantidad = await EgresosModel.count({
      transaction,
    });

    const data = await EgresosModel.create(
      {
        ...payload,
        numero_recibo: cantidad + 1,
      },
      {
        transaction,
      },
    );

    return data;
  }
  static async update({ id, payload, transaction = null }) {
    const data = await EgresosModel.findByPk(id, { transaction });
    if (!data) {
      return null;
    }
    await data.update(payload, { transaction });
    return data;
  }
  static async changeStatus({ id, transaction = null }) {
    const data = await EgresosModel.findByPk(id, { transaction });
    if (!data) {
      return null;
    }
    await data.update({ estado: !data.estado }, { transaction });
    return data;
  }
}
