import { ReciboReporteRepository } from '../repository.js';

export class GetEgresoRangoFechaUseCase {
  static async execute({ query }) {
    const data = await ReciboReporteRepository.getEgresoRangoFecha({
      estado: query.estado,
      fecha_final: query.fecha_final,
      fecha_inicio: query.fecha_inicio,
      limit: query.limit,
      page: query.page,
      search: query.search,
    });

    return data;
  }
}
