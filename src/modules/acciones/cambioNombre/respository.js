import { cambiarNombreModel } from '../../../models/cambioNombre.model.js';
import { accionModel } from '../../../models/accion/accion.model.js';
import { col, Op } from 'sequelize';

export class CambioNombreRepository {
  static async getAll({ tipo_servicio, search, page = 1, limit = 10 }) {
    const offset = (page - 1) * limit;

    const where = {
      tipo_servicio,
    };

    // BUSCADOR DINÁMICO
    const busqueda = search?.trim();

    if (busqueda) {
      const patron = `%${busqueda.replace(/\s+/g, '%')}%`;

      where[Op.or] = [
        {
          socio_antiguo_snapshot: {
            [Op.iLike]: patron,
          },
        },
        {
          socio_nuevo_snapshot: {
            [Op.iLike]: patron,
          },
        },
        {
          '$accionCambioNombre.codigo_interno$': {
            [Op.iLike]: patron,
          },
        },
      ];
    }

    const { count, rows } = await cambiarNombreModel.findAndCountAll({
      attributes: [
        'id',
        ['socio_antiguo_snapshot', 'socio_antiguo'],
        ['socio_nuevo_snapshot', 'socio_nuevo'],
        'tipo',
        [col('accionCambioNombre.codigo_interno'), 'codigo_interno'],
        'monto',
        'observacion',
      ],
      include: [
        {
          model: accionModel,
          as: 'accionCambioNombre',
          attributes: [],
        },
      ],
      where,
      order: [['createdAt', 'DESC']],
      limit,
      offset,
      raw: true,
      distinct: true,
      subQuery: false,
    });

    return {
      data: rows,
      pagination: {
        total: count,
        page,
        limit,
        totalPages: Math.ceil(count / limit),
        hasNextPage: page * limit < count,
        hasPrevPage: page > 1,
      },
    };
  }
  static async create({ payload, transaction = null }) {
    const data = await cambiarNombreModel.create(payload, { transaction });
    return data;
  }
  static async update({ id, payload, transaction = null }) {
    const data = await cambiarNombreModel.findByPk(id, { transaction });
    if (!data) {
      return data;
    }
    await data.update(payload, { transaction });
    return data;
  }
}
