import { GetSelectByServicioUseCase } from './use-case/get-select-by-servicio.use-case.js';
import { GetAccionByTipoServicioUseCase } from './use-case/get-accion-by-tipo-servicio.use-case.js';
import { GetAllUseCase } from './use-case/get-all.use-case.js';
import { GetByIdWithDetallesCobroUseCase } from './use-case/get-by-with-detalles-cobro.use-case.js';

export class AccionController {
  static async getAll(req, res) {
    const data = await GetAllUseCase.execute({ query: req.validated.query });
    return res.status(200).json({ ok: true, data });
  }
  static async getByIdWithDetallesCobro(req, res) {
    const data = await GetByIdWithDetallesCobroUseCase.execute({
      id: req.validated.params.id,
    });
    return res.status(200).json({ ok: true, data });
  }
  static async getSelectByServicio(req, res) {
    const filtros = req.validated?.query ?? req.validated?.body ?? {};
    const data = await GetSelectByServicioUseCase.execute({
      tipo_servicio: filtros.tipo_servicio,
      search: filtros.search,
    });
    return res
      .status(200)
      .json({ ok: true, message: 'Datos obtenidos correctamente', data });
  }
  static async GetAccionByTipoServicio(req, res) {
    const data = await GetAccionByTipoServicioUseCase.execute({
      search: req.validated.query.search,
      tipo_servicio: req.validaetd.query.tipo_servicio,
    });
    return res.status(200).json({ ok: true, data });
  }
}
