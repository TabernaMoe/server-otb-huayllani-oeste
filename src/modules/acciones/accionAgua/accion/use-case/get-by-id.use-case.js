import { AccionAguaRepository } from '../repository.js';

export class GetByIdUseCase {
  static async execute({ id }) {
    const data = await AccionAguaRepository.getByIdWithDetallesCobros({ id });
    return data;
  }
}
