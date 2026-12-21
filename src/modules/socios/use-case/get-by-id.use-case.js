import { SocioRepository } from '../socio.repository.js';

export class GetByIdUseCase {
  static async execute({ id }) {
    const data = await SocioRepository.getById({ id });
    return data;
  }
}
