import { EgresosModel } from '../../../models/egresos/egresos.model.js';
import { CategoriaGastosModel } from '../../../models/egresos/categoriaGasto.model.js';
import { col, Op } from 'sequelize';

export class ReciboReporteRepository {
  static async getEgresoRangoFecha({
    page,
    limit,
    search,
    estado,
    fecha_inicio,
    fecha_final,
  }) {
    const offset = (page - 1) * limit;

    const where = {};

    if (fecha_inicio && fecha_final) {
      const fechaFin = new Date(`${fecha_final}T00:00:00Z`);

      fechaFin.setUTCDate(fechaFin.getUTCDate() + 1);

      where.fecha = {
        [Op.gte]: fecha_inicio,
        [Op.lt]: fechaFin.toISOString().slice(0, 10),
      };
    }

    if (estado !== undefined && estado !== null && estado !== '') {
      where.estado = estado;
    }

    if (search?.trim()) {
      const term = search.trim();

      where[Op.or] = [
        {
          concepto: {
            [Op.like]: `%${term}%`,
          },
        },
        {
          beneficiario: {
            [Op.like]: `%${term}%`,
          },
        },
      ];

      // BUSCAR POR NÚMERO DE RECIBO
      if (/^\d+$/.test(term) && Number.isSafeInteger(Number(term))) {
        where[Op.or].push({
          numero_recibo: Number(term),
        });
      }
    }

    const { count, rows } = await EgresosModel.findAndCountAll({
      attributes: [
        'id',
        'numero_recibo',
        'fecha',
        'concepto',
        'monto',
        'beneficiario',
        'observaciones',
        'estado',
        [col('categoria.nombre_gasto'), 'nombre_gasto'],
      ],
      include: [
        {
          model: CategoriaGastosModel,
          as: 'categoria',
          attributes: [],
        },
      ],
      where,
      limit,
      offset,
      order: [['numero_recibo', 'DESC']],
      distinct: true,
      subQuery: false,
      raw: true,
    });

    return {
      data: rows,
      pagination: {
        total: count,
        page,
        limit,
        totalPages: Math.ceil(count / limit),
        hasNextPage: page * limit < count,
        hasPreviousPage: page > 1,
      },
    };
  }
}
