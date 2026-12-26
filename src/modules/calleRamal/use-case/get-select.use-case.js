import { CalleRepository } from '../calle.repository.js';

export class GetSelectUseCase {
  static async execute() {
    const data = await CalleRepository.getSelect();
    return data;
  }
}
