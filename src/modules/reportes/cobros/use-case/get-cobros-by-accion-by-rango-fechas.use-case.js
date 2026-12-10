import { CobroReportesRepository } from '../repository.js';

export class GetCobrosByAccionByRangoFechasUseCase {
  static async execute({ query }) {
    const data = await CobroReportesRepository.getCobrosByAccionByRangoFecha({
      limit: query?.limit,
      page: query?.page,
      search: query?.search,
      tipo_cobro: query?.tipo_cobro,
      estado: query?.estado,
      fecha_inicio: query?.fecha_inicio,
      fecha_final: query?.fecha_final,
      accion_id: query?.accion_id,
      calle_id: query?.calle_id,
    });
    return data;
  }
}
