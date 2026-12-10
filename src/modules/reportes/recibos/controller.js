import { GetRecibosBySocioByRangoFechaUseCase } from './use-case/getRecibosBySocioByRangoFechas.use-case.js';
import { GetRecibosByAccionByRangoFechaUseCase } from './use-case/getRecibosByAccionByRangoFechas.use-case.js';
export class ReciboReporteController {
  static async getRecibosBySocioByRangoFecha(req, res) {
    const data = await GetRecibosBySocioByRangoFechaUseCase.execute({
      query: req.validated.query,
    });
    return res.status(200).json({ ok: true, data });
  }
  static async getRecibosByAccionByRangoFecha(req, res) {
    const data = await GetRecibosByAccionByRangoFechaUseCase.execute({
      query: req.validated.query,
    });

    return res.status(200).json({ ok: true, data });
  }
}
