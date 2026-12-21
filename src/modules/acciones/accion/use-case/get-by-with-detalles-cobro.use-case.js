import { AccionRepository } from '../repository.js';

export class GetByIdWithDetallesCobroUseCase {
  static async execute({ id }) {
    const data = await AccionRepository.getByIdWithDetallesCobros({ id });
    return data;
  }
}
