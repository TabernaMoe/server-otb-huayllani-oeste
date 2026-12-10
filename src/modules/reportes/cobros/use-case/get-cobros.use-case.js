import { CobroReportesRepository } from '../repository.js';

export class GetCobrosUseCase {
  static async execute({ query }) {
    const data = await CobroReportesRepository.getCobrosBySocioByRangoFecha({
      limit: query?.limit,
      page: query?.page,
      search: query?.search,
      tipo_cobro: query?.tipo_cobro,
      estado: query?.estado,
      fecha_inicio: query?.fecha_inicio,
      fecha_final: query?.fecha_final,
      socio_id: query?.socio_id,
      tipo_accion: query?.tipo_accion,
      calle_id: query?.calle_id,
    });
    return data;
  }
}
