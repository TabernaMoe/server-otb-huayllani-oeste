import { cobroModel } from '../../../models/cobros/cobro.model.js';
import {
  pagoDetalleModel,
  pagoModel,
} from '../../../models/cobros/pago.model.js';
import { reciboModel } from '../../../models/cobros/recibo.model.js';
import { socioModel } from '../../../models/socio.model.js';
import { accionModel } from '../../../models/accion/accion.model.js';
import { calleRamalModel } from '../../../models/calleRamal.model.js';
import { col, fn, Op, where as sequelizeWhere } from 'sequelize';
import { getRangoFechas } from '../../../utils/funciones.js';

export class ReciboReporteRepository {
  static async getRecibosBySocioByRangoFecha({
    page,
    limit,
    search,
    estado,
    socio_id,
    calle_id,
    fecha_inicio,
    fecha_final,
    tipo_accion,
    tipo_cobro,
  }) {
    const offset = (page - 1) * limit;

    const filtrosCobro = {};

    if (tipo_cobro) {
      filtrosCobro.tipo_cobro = tipo_cobro;
    }
    if (socio_id) {
      filtrosCobro.socio_id = socio_id;
    }

    const filtrosAccion = {};

    if (calle_id) {
      filtrosAccion.calle_id = calle_id;
    }
    if (tipo_accion) {
      filtrosAccion.tipo_servicio = tipo_accion;
    }

    const filtrosRecibo = {};

    if (fecha_inicio && fecha_final) {
      const { inicio, fin } = getRangoFechas({
        fechaInicio: fecha_inicio,
        fechaFin: fecha_final,
      });

      filtrosRecibo.fecha_emision = {
        [Op.gte]: inicio,
        [Op.lt]: fin,
      };
    }

    if (estado !== undefined && estado !== null && estado !== '') {
      filtrosRecibo.estado = estado;
    }

    // FILTRAR POR NOMBRE O CI
    if (search?.trim()) {
      const busqueda = `%${search.trim()}%`;

      filtrosCobro[Op.or] = [
        {
          '$cobroPagoDetalle.socioCobro.ci_socio$': {
            [Op.iLike]: busqueda,
          },
        },
        sequelizeWhere(
          fn(
            'CONCAT_WS',
            ' ',
            col('cobroPagoDetalle.socioCobro.nombres'),
            col('cobroPagoDetalle.socioCobro.primer_apellido'),
            col('cobroPagoDetalle.socioCobro.segundo_apellido'),
          ),
          {
            [Op.iLike]: busqueda,
          },
        ),
      ];
    }

    const { count, rows } = await pagoDetalleModel.findAndCountAll({
      attributes: [
        // ['id', 'detalle_pago_id'],
        // 'cobro_id',
        // 'pago_id',

        // DATOS DEL RECIBO
        [col('pagoDetalle.recibo.id'), 'id'],
        [col('pagoDetalle.recibo.numero_recibo'), 'numero_recibo'],
        [col('pagoDetalle.recibo.fecha_emision'), 'fecha_emision'],

        // DATOS DEL PAGO
        [col('pagoDetalle.metodo_pago'), 'metodo_pago'],
        [col('pagoDetalle.fecha_pago'), 'fecha_pago'],
        [col('pagoDetalle.monto_pagado'), 'total_pago'],
        // MONTO PAGADO ESPECÍFICAMENTE A ESTE COBRO
        ['monto', 'monto_pagado'],

        // DATOS DEL SOCIO
        [
          fn(
            'CONCAT_WS',
            ' ',
            col('cobroPagoDetalle.socioCobro.nombres'),
            col('cobroPagoDetalle.socioCobro.primer_apellido'),
            col('cobroPagoDetalle.socioCobro.segundo_apellido'),
          ),
          'nombre_socio',
        ],
        [col('cobroPagoDetalle.socioCobro.ci_socio'), 'ci_socio'],

        // DATOS DEL COBRO
        [col('cobroPagoDetalle.concepto'), 'concepto'],
        [col('cobroPagoDetalle.descripcion'), 'descripcion'],
        [col('cobroPagoDetalle.tipo_cobro'), 'tipo_cobro'],
        [col('cobroPagoDetalle.monto_total'), 'monto_pagar'],
        [col('cobroPagoDetalle.saldo'), 'saldo_actual'],

        // DATOS DE LA ACCIÓN
        [
          col('cobroPagoDetalle.accionCobro.calleAccion.nombre_calle'),
          'nombre_calle',
        ],
        [col('cobroPagoDetalle.accionCobro.tipo_servicio'), 'tipo_servicio'],
        [col('cobroPagoDetalle.accionCobro.codigo_interno'), 'codigo_interno'],
        [col('pagoDetalle.recibo.estado'), 'estado'],
      ],
      include: [
        {
          model: cobroModel,
          as: 'cobroPagoDetalle',
          attributes: [],
          where: filtrosCobro,
          required: true,
          include: [
            {
              model: socioModel,
              as: 'socioCobro',
              attributes: [],
            },
            {
              model: accionModel,
              as: 'accionCobro',
              attributes: [],
              where: filtrosAccion,
              include: [
                {
                  model: calleRamalModel,
                  as: 'calleAccion',
                  attributes: [],
                },
              ],
            },
          ],
        },
        {
          model: pagoModel,
          as: 'pagoDetalle',
          attributes: [],
          required: true,

          include: [
            {
              model: reciboModel,
              as: 'recibo',
              where: filtrosRecibo,
              attributes: [],
              required: true,
            },
          ],
        },
      ],

      limit,
      offset,
      order: [
        [col('pagoDetalle.recibo.fecha_emision'), 'DESC'],
        ['id', 'DESC'],
      ],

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
  static async getRecibosByAccionByRangoFecha({
    page,
    limit,
    search,
    estado,
    accion_id,
    calle_id,
    fecha_inicio,
    fecha_final,
    tipo_accion,
    tipo_cobro,
  }) {
    const offset = (page - 1) * limit;

    const filtrosCobro = {};

    if (tipo_cobro) {
      filtrosCobro.tipo_cobro = tipo_cobro;
    }
    if (accion_id) {
      filtrosCobro.accion_id = accion_id;
    }

    const filtrosAccion = {};

    if (calle_id) {
      filtrosAccion.calle_id = calle_id;
    }
    if (tipo_accion) {
      filtrosAccion.tipo_servicio = tipo_accion;
    }

    const filtrosRecibo = {};

    if (fecha_inicio && fecha_final) {
      const { inicio, fin } = getRangoFechas({
        fechaInicio: fecha_inicio,
        fechaFin: fecha_final,
      });

      filtrosRecibo.fecha_emision = {
        [Op.gte]: inicio,
        [Op.lt]: fin,
      };
    }

    if (estado !== undefined && estado !== null && estado !== '') {
      filtrosRecibo.estado = estado;
    }

    // FILTRAR POR NOMBRE O CI
    if (search?.trim()) {
      const busqueda = `%${search.trim()}%`;

      filtrosCobro[Op.or] = [
        {
          '$cobroPagoDetalle.socioCobro.ci_socio$': {
            [Op.iLike]: busqueda,
          },
        },
        sequelizeWhere(
          fn(
            'CONCAT_WS',
            ' ',
            col('cobroPagoDetalle.socioCobro.nombres'),
            col('cobroPagoDetalle.socioCobro.primer_apellido'),
            col('cobroPagoDetalle.socioCobro.segundo_apellido'),
          ),
          {
            [Op.iLike]: busqueda,
          },
        ),
      ];
    }

    const { count, rows } = await pagoDetalleModel.findAndCountAll({
      attributes: [
        // ['id', 'detalle_pago_id'],
        // 'cobro_id',
        // 'pago_id',

        // DATOS DEL RECIBO
        [col('pagoDetalle.recibo.id'), 'id'],
        [col('pagoDetalle.recibo.numero_recibo'), 'numero_recibo'],
        [col('pagoDetalle.recibo.fecha_emision'), 'fecha_emision'],

        // DATOS DEL PAGO
        [col('pagoDetalle.metodo_pago'), 'metodo_pago'],
        [col('pagoDetalle.fecha_pago'), 'fecha_pago'],
        [col('pagoDetalle.monto_pagado'), 'total_pago'],
        // MONTO PAGADO ESPECÍFICAMENTE A ESTE COBRO
        ['monto', 'monto_pagado'],

        // DATOS DEL SOCIO
        [
          fn(
            'CONCAT_WS',
            ' ',
            col('cobroPagoDetalle.socioCobro.nombres'),
            col('cobroPagoDetalle.socioCobro.primer_apellido'),
            col('cobroPagoDetalle.socioCobro.segundo_apellido'),
          ),
          'nombre_socio',
        ],
        [col('cobroPagoDetalle.socioCobro.ci_socio'), 'ci_socio'],

        // DATOS DEL COBRO
        [col('cobroPagoDetalle.concepto'), 'concepto'],
        [col('cobroPagoDetalle.descripcion'), 'descripcion'],
        [col('cobroPagoDetalle.tipo_cobro'), 'tipo_cobro'],
        [col('cobroPagoDetalle.monto_total'), 'monto_pagar'],
        [col('cobroPagoDetalle.saldo'), 'saldo_actual'],

        // DATOS DE LA ACCIÓN
        [
          col('cobroPagoDetalle.accionCobro.calleAccion.nombre_calle'),
          'nombre_calle',
        ],
        [col('cobroPagoDetalle.accionCobro.tipo_servicio'), 'tipo_servicio'],
        [col('cobroPagoDetalle.accionCobro.codigo_interno'), 'codigo_interno'],
        [col('pagoDetalle.recibo.estado'), 'estado'],
      ],
      include: [
        {
          model: cobroModel,
          as: 'cobroPagoDetalle',
          attributes: [],
          where: filtrosCobro,
          required: true,
          include: [
            {
              model: socioModel,
              as: 'socioCobro',
              attributes: [],
            },
            {
              model: accionModel,
              as: 'accionCobro',
              attributes: [],
              where: filtrosAccion,
              include: [
                {
                  model: calleRamalModel,
                  as: 'calleAccion',
                  attributes: [],
                },
              ],
            },
          ],
        },
        {
          model: pagoModel,
          as: 'pagoDetalle',
          attributes: [],
          required: true,

          include: [
            {
              model: reciboModel,
              as: 'recibo',
              where: filtrosRecibo,
              attributes: [],
              required: true,
            },
          ],
        },
      ],

      limit,
      offset,
      order: [
        [col('pagoDetalle.recibo.fecha_emision'), 'DESC'],
        ['id', 'DESC'],
      ],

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
