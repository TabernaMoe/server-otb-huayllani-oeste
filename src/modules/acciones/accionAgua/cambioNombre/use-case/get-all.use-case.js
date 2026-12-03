import { CambioNombreRepository } from '../../../cambioNombre/cambioNombre.respository.js';

export class GetAllUseCase {
  static async execute({ search, limit, page }) {
    const data = await CambioNombreRepository.getAll({
      search,
      tipo_servicio: 'AGUA',
      limit,
      page,
    });
    return data;
  }
}
