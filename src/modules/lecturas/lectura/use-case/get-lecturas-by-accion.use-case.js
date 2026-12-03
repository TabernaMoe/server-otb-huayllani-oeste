import { LecturaRespository } from '../repository.js';

export class GetLecturasByAccionUseCase {
  static async execute({ accion_id }) {
    const data = await LecturaRespository.getLecturasByAccion({ accion_id });
    return data;
  }
}
