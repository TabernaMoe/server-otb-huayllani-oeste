import { SocioRepository } from '../socio.repository.js';

export class GetSelectByCobroUseCase {
  static async execute({ search = '' }) {
    const data = await SocioRepository.getSelectByCobro({ search });
    return data;
  }
}
