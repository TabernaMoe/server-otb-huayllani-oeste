import { ReciboReporteRepository } from '../repository.js';

export class GetRecibosByAccionByRangoFechaUseCase {
  static async execute({ query }) {
    const data = await ReciboReporteRepository.getRecibosByAccionByRangoFecha({
      calle_id: query.calle_id,
      estado: query.estado,
      fecha_final: query.fecha_final,
      fecha_inicio: query.fecha_inicio,
      limit: query.limit,
      page: query.page,
      search: query.search,
      accion_id: query.accion_id,
      tipo_accion: query.tipo_accion,
      tipo_cobro: query.tipo_cobro,
    });

    return data;
  }
}
