import { AccionRepository } from '../repository.js';

export class GetAllUseCase {
  static async execute({ query }) {
    const data = await AccionRepository.getAll({
      tipo_servicio: query.tipo_servicio,
      calle_id: query.calle_id,
      estado: query.estado,
      tarifa_id: query.tarifa_id,
    });
    return data;
  }
}
