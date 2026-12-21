import { accionModel } from '../../../../models/accion/accion.model.js';
import { detalleAccionModel } from '../../../../models/accion/detalleAccion.model.js';
import { socioModel } from '../../../../models/socio.model.js';
import { tarifaModel } from '../../../../models/tarifa/tarifa.model.js';
import { calleRamalModel } from '../../../../models/calleRamal.model.js';
import { cobroModel } from '../../../../models/cobros/cobro.model.js';
import { cobroAccionModel } from '../../../../models/cobros/tipoCobros/cobroAccion.model.js';
import { accionDetalleModel } from '../../../../models/accion/accionDetalle.model.js';

import { col, fn } from 'sequelize';
import { tipoAccionModel } from '../../../../models/accion/tipoAccion.model.js';

export class AccionAguaRepository {
  static async getAll() {
    const data = await accionModel.findAll({
      attributes: [
        'id',
        'codigo_interno',
        'estado',
        [col('socioAccion.cedula_identidad'), 'ci_socio'],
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
        {
          model: detalleAccionModel,
          as: 'detallesAccion',
          through: {
            attributes: [],
          },
        },
      ],
      where: {
        tipo_servicio: 'AGUA',
      },
    });
    return data;
  }
  static async getById({ id, transaction }) {
    const data = await accionModel.findByPk(id, {
      raw: true,
      transaction,
    });
    if (!data) {
      return null;
    }
    return data;
  }

  static async getByIdWithDetallesCobros({ id, transaction = null }) {
    const data = await accionModel.findByPk(id, {
      attributes: {
        include: [
          [
            fn(
              'concat_ws',
              ' ',
              col('socioAccion.cedula_identidad'),
              col('socioAccion.nombres'),
              col('socioAccion.primer_apellido'),
              col('socioAccion.segundo_apellido'),
            ),
            'socio',
          ],
        ],
        exclude: ['createdAt', 'updatedAt'],
      },
      include: [{ model: socioModel, as: 'socioAccion', attributes: [] }],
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
        [col('detalleAccionAD.tipo_accion_id'), 'tipo_accion_id'],
      ],

      where: { accion_id: id },
      include: [
        { model: detalleAccionModel, as: 'detalleAccionAD', attributes: [] },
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
    return {
      ...data,
      tipo_accion_id: detallesAccion[0].tipo_accion_id,
      detallesAccion: detallesAccion.map((row) => ({
        ...row,
        tipo_accion_id: undefined,
      })),
    };
  }
  static async create({ payload, transaction = null }) {
    const data = await accionModel.create(payload, { transaction });
    return data.toJSON();
  }
  static async getUltimaAccion({ transaction }) {
    const data = await accionModel.findOne({
      attributes: ['codigo_interno'],
      where: {
        tipo_servicio: 'AGUA',
      },
      order: [['codigo_interno', 'DESC']],
      transaction,
      raw: true,
    });
    if (!data) {
      return null;
    }
    return data;
  }
  static async update({ id, payload, transaction = null }) {
    const data = await accionModel.findByPk(id, { transaction });
    if (!data) {
      return null;
    }
    await data.update(payload, { transaction });
    return data;
  }
}
