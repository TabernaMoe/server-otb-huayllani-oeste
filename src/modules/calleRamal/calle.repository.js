import { calleRamalModel } from '../../models/calleRamal.model.js';

export class CalleRepository {
  static async getById({ id, transaction }) {
    const data = await calleRamalModel.findByPk(id, {
      transaction,
      raw: true,
    });
    if (!data) {
      return null;
    }
    return data;
  }
  static async getSelect() {
    const data = await calleRamalModel.findAll({
      attributes: [
        ['id', 'value'],
        ['nombre_calle', 'label'],
      ],
      raw: true,
    });

    return data;
  }
}
