import { col, fn, Op, cast, where as sequelizeWhere, where } from 'sequelize';
import { accionModel } from '../../../models/accion/accion.model.js';
import { socioModel } from '../../../models/socio.model.js';
import { tarifaModel } from '../../../models/tarifa/tarifa.model.js';
import { calleRamalModel } from '../../../models/calleRamal.model.js';
import { accionDetalleModel } from '../../../models/accion/accionDetalle.model.js';
import { cobroModel } from '../../../models/cobros/cobro.model.js';
import { cobroAccionModel } from '../../../models/cobros/tipoCobros/cobroAccion.model.js';

export class AccionRepository {
  static async getAll({
    tipo_servicio,
    calle_id = null,
    tarifa_id = null,
    estado = null,
  }) {
    if (!tipo_servicio) {
      return [];
    }
    let where = { tipo_servicio };

    if (calle_id) {
      where.calle_id = calle_id;
    }
    if (tarifa_id) {
      where.tarifa_id = tarifa_id;
    }
    if (estado) {
      where.estado = estado;
    }

    const data = await accionModel.findAll({
      attributes: [
        'id',
        'codigo_interno',
        'estado',
        'socio_id',
        [col('socioAccion.ci_socio'), 'ci_socio'],
        [
          fn(
            'concat_ws',
            ' ',
            col('socioAccion.nombres'),
            col('socioAccion.primer_apellido'),
            col('socioAccion.segundo_apellido'),
          ),
          'nombre_socio',
        ],
        [col('tarifaAccion.nombre_tarifa'), 'nombre_tarifa'],
        [col('calleAccion.nombre_calle'), 'nombre_calle'],
      ],
      include: [
        {
          model: socioModel,
          as: 'socioAccion',
          attributes: [],
        },
        {
          model: tarifaModel,
          as: 'tarifaAccion',
          attributes: [],
        },
        {
          model: calleRamalModel,
          as: 'calleAccion',
          attributes: [],
        },
      ],
      where,
    });
    return data;
  }
  static async getById({ id, transaction = null }) {
    const data = await accionModel.findByPk(id, { transaction, raw: true });
    return !data ? null : data;
  }
  static async getByIdWithDetallesCobros({ id, transaction }) {
    const data = await accionModel.findByPk(id, {
      attributes: {
        exclude: ['createdAt', 'updatedAt', 'tarifa_id', 'nro_medidor'],
      },
      raw: true,
      transaction,
    });
    if (!data) {
      return null;
    }

    const detallesAccion = await accionDetalleModel.findAll({
      attributes: [
        ['detalle_accion_id', 'id'],
        [col('cobrosAccionDetalle.accionCobroDetalle.estado'), 'estado'],
      ],

      where: { accion_id: id },
      include: [
        // { model: detalleAccionModel, as: 'detalleAccionAD' },
        {
          model: cobroAccionModel,
          as: 'cobrosAccionDetalle',
          attributes: [],
          include: [
            {
              model: cobroModel,
              as: 'accionCobroDetalle',
              attributes: [],
            },
          ],
        },
      ],
      raw: true,
    });
    return { ...data, detallesAccion };
  }
  static async update({ id, payload, transaction = null }) {
    const data = await accionModel.findByPk(id, { transaction });
    if (!data) {
      return null;
    }
    await data.update(payload, { transaction });
    return data;
  }
  static async getSelectByServicio({ search, tipo_servicio, todos = true }) {
    // Filtrar por tipo de servicio
    if (!tipo_servicio) {
      return [];
    }

    const filtros = { tipo_servicio };

    // Nombre completo del socio
    const nombreCompleto = fn(
      'CONCAT_WS',
      ' ',
      col('socioAccion.nombres'),
      col('socioAccion.primer_apellido'),
      col('socioAccion.segundo_apellido'),
    );

    // Código interno + nombre completo
    const labelCompleto = fn(
      'CONCAT_WS',
      ' - ',
      col('codigo_interno'),
      nombreCompleto,
    );

    // Buscar por código interno o nombre completo
    if (search?.trim()) {
      const busqueda = `%${search.trim()}%`;

      filtros[Op.or] = [
        sequelizeWhere(cast(col('acciones.codigo_interno'), 'TEXT'), {
          [Op.iLike]: `%${search}%`,
        }),
        sequelizeWhere(nombreCompleto, {
          [Op.iLike]: busqueda,
        }),
      ];
    }

    const data = await accionModel.findAll({
      attributes: [['id', 'value'], 'codigo_interno', [labelCompleto, 'label']],
      include: [
        {
          model: socioModel,
          as: 'socioAccion',
          attributes: [],
        },
      ],
      where: filtros,
      limit: 10,
      order: [['codigo_interno', 'ASC']],
      subQuery: false,
      raw: true,
    });

    if (todos) {
      return [
        {
          value: 0,
          codigo_interno: 0,
          label:
            tipo_servicio == 'AGUA'
              ? 'TODOS-ACCIONES AGUA'
              : 'TODOS-ACCIONES ALCANTARILLADO',
        },
        ...data,
      ];
    } else {
      return data;
    }
  }
  static async getAccionByTipoServicio({ tipo_servicio, search }) {
    if (!tipo_servicio) {
      return [];
    }

    const where = { tipo_servicio };

    const busqueda = search?.trim().replace(/\s+/g, ' ');

    const nombreCompleto = fn(
      'concat_ws',
      ' ',
      col('socioAccion.nombres'),
      col('socioAccion.primer_apellido'),
      col('socioAccion.segundo_apellido'),
    );

    if (busqueda) {
      const filtro = `%${busqueda}%`;

      where[Op.or] = [
        sequelizeWhere(cast(col('codigo_interno'), 'TEXT'), {
          [Op.iLike]: filtro,
        }),
        sequelizeWhere(cast(col('socioAccion.ci_socio'), 'TEXT'), {
          [Op.iLike]: filtro,
        }),
        sequelizeWhere(nombreCompleto, {
          [Op.iLike]: filtro,
        }),
        {
          '$calleAccion.nombre_calle$': {
            [Op.iLike]: filtro,
          },
        },
      ];
    }

    const data = await accionModel.findAll({
      attributes: [
        'id',
        'codigo_interno',
        [col('socioAccion.ci_socio'), 'ci_socio'],
        [nombreCompleto, 'nombre_socio'],
        [col('calleAccion.nombre_calle'), 'nombre_calle'],
      ],
      include: [
        {
          model: socioModel,
          as: 'socioAccion',
          attributes: [],
        },
        {
          model: calleRamalModel,
          as: 'calleAccion',
          attributes: [],
        },
      ],
      where,
      limit: busqueda ? undefined : 30,
      order: [['id', 'ASC']],
      raw: true,
    });

    return data;
  }
  static async getByIdByTipoServicio({
    id,
    tipo_servicio,
    transaction = null,
  }) {
    const data = await accionModel.findOne({
      where: {
        id,
        tipo_servicio,
      },
      transaction,
      raw: true,
    });
    return !data ? null : data;
  }
}
