import { SocioRepository } from '../socio.repository.js';

export class GetAllUseCase {
  static async execute() {
    const data = await SocioRepository.getAll();
    return data;
  }
}
