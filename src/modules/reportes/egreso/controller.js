import { GetEgresoRangoFechaUseCase } from './use-case/getEgresoByRangoFechas.use-case.js';

export class ReporteEgresoController {
  static async getEgresoByRangoFecha(req, res) {
    const data = await GetEgresoRangoFechaUseCase.execute({
      query: req.validated.query,
    });

    return res.status(200).json({ ok: true, data });
  }
}
