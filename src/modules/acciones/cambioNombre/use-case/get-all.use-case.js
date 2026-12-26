import { CambioNombreRepository } from '../respository.js';

export class GetAllUseCase {
  static async execute({ search, tipo_servicio, limit, page }) {
    const data = await CambioNombreRepository.getAll({
      search,
      tipo_servicio,
      limit,
      page,
    });
    return data;
  }
}
