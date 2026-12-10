import { ReciboReporteRepository } from '../repository.js';

export class GetRecibosBySocioByRangoFechaUseCase {
  static async execute({ query }) {
    const data = await ReciboReporteRepository.getRecibosBySocioByRangoFecha({
      calle_id: query.calle_id,
      estado: query.estado,
      fecha_final: query.fecha_final,
      fecha_inicio: query.fecha_inicio,
      limit: query.limit,
      page: query.page,
      search: query.search,
      socio_id: query.socio_id,
      tipo_accion: query.tipo_accion,
      tipo_cobro: query.tipo_cobro,
    });

    return data;
  }
}
