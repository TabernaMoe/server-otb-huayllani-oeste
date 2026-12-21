import { SocioRepository } from '../socio.repository.js';

export class GetSelectUseCase {
  static async execute({ search }) {
    const data = await SocioRepository.getSelect({ search });
    return data;
  }
}
