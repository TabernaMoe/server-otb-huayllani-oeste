import { col, fn, Sequelize, Op } from 'sequelize';
import { socioModel } from '../../models/socio.model.js';
import { usuarioModel } from '../../models/auth/usuario.model.js';

export class SocioRepository {
  static async getAll() {
    const data = await socioModel.findAll({
      attributes: [
        'id',
        [
          fn(
            'CONCAT_WS',
            ' ',
            col('nombres'),
            col('primer_apellido'),
            col('segundo_apellido'),
          ),
          'socio',
        ],
        [
          fn('CONCAT_WS', ' ', col('cedula_identidad'), col('ci_expedido')),
          'ci_socio',
        ],
        'numero_celular',
        'genero',
        [col('usuarioSocio.nombre_usuario'), 'nombre_usuario'],
        [col('usuarioSocio.estado'), 'estado'],
      ],
      include: [
        {
          model: usuarioModel,
          as: 'usuarioSocio',
          attributes: [],
        },
      ],
      order: [['createdAt', 'DESC']],
    });
    return data;
  }
  static async getSelect({ search = '' } = {}) {
    const filtros = {};
    const termino = search?.trim() || '';

    const nombreCompleto = fn(
      'CONCAT_WS',
      ' ',
      col('cedula_identidad'),
      col('nombres'),
      col('primer_apellido'),
      col('segundo_apellido'),
    );

    if (termino) {
      const palabras = termino.split(/\s+/);

      filtros[Op.and] = palabras.map((palabra) =>
        Sequelize.where(nombreCompleto, {
          [Op.iLike]: `%${palabra}%`,
        }),
      );
    }

    const data = await socioModel.findAll({
      attributes: [
        ['id', 'value'],
        [nombreCompleto, 'label'],
      ],
      include: [
        {
          model: usuarioModel,
          as: 'usuarioSocio',
          attributes: [],
          where: {
            estado: true,
          },
        },
      ],
      where: filtros,
      limit: termino ? 20 : 10,
      raw: true,
      order: [['createdAt', 'DESC']],
    });

    return data;
  }
  static async getSelectByCobro({ search = '' }) {
    const filtros = {};
    const termino = search?.trim() || '';

    const nombreCompleto = fn(
      'CONCAT_WS',
      ' ',
      col('nombres'),
      col('primer_apellido'),
      col('segundo_apellido'),
    );

    if (termino) {
      const palabras = termino.split(/\s+/);

      filtros[Op.or] = [
        // Buscar por nombre completo
        {
          [Op.and]: palabras.map((palabra) =>
            Sequelize.where(nombreCompleto, {
              [Op.iLike]: `%${palabra}%`,
            }),
          ),
        },

        // Buscar por cédula de identidad
        {
          cedula_identidad: {
            [Op.iLike]: `%${termino}%`,
          },
        },
      ];
    }

    const data = await socioModel.findAll({
      attributes: [
        'id',
        [nombreCompleto, 'nombre_completo'],
        'cedula_identidad',
      ],
      include: [
        {
          model: usuarioModel,
          as: 'usuarioSocio',
          attributes: [],
          where: {
            estado: true,
          },
        },
      ],
      where: filtros,
      limit: termino ? 20 : 10,
      raw: true,
      order: [['createdAt', 'DESC']],
    });

    return data;
  }
  static async getByCi({ cedula_identidad, transaction = null }) {
    const data = await socioModel.findOne({
      where: {
        cedula_identidad,
      },
      transaction,
      raw: true,
    });
    return data;
  }
  static async getById({ id, transaction }) {
    const data = await socioModel.findByPk(id, {
      transaction,
      raw: true,
    });

    return data;
  }
  static async create({ payload, transaction = null }) {
    const data = await socioModel.create(payload, { transaction });
    return data;
  }
  static async update({ id, payload, transaction = null }) {
    const data = await socioModel.findByPk(id, { transaction });
    if (!data) {
      return null;
    }
    await data.update(payload, { transaction });
    return data;
  }
}
