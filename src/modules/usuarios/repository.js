import { usuarioModel } from '../../models/auth/usuario.model.js';

export class UsuarioRepository {
  static async getById({ id, transaction = null }) {
    const data = await usuarioModel.findByPk(id, { transaction, raw: true });
    return data;
  }
  static async create({ payload, transaction = null }) {
    const data = await usuarioModel.create(payload, { transaction });
    return data;
  }
  static async update({ id, payload, transaction = null }) {
    const data = await usuarioModel.findByPk(id, { transaction });
    if (!data) return null;
    await data.update(payload, { transaction });
    return data;
  }
}
