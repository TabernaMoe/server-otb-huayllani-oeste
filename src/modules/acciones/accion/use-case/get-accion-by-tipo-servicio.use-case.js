import { AccionRepository } from '../repository.js';

export class GetAccionByTipoServicioUseCase {
  static async execute({ tipo_servicio, search, todos }) {
    const data = await AccionRepository.getSelectByServicio({
      tipo_servicio,
      search,
      todos,
    });
    return data;
  }
}
