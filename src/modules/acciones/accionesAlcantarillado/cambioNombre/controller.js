import { GetAllUseCase } from './use-case/get-all.use-case.js';
import { ChangeNameByServiceUseCase } from '../../accion/use-case/change-name-by-services.use-case.js';
import { GetAccionByTipoServicioUseCase } from '../../accion/use-case/get-accion-by-tipo-servicio.use-case.js';

export class CambiarNombreController {
  static async getAll(req, res) {
    const data = await GetAllUseCase.execute({
      limit: req.validated.query.limit,
      page: req.validated.query.page,
      search: req.validated.query.search,
    });
    return res.status(200).json({ ok: true, data });
  }
  static async changeNameByService(req, res) {
    const data = await ChangeNameByServiceUseCase.execute({
      payload: req.validated.body,
      tipo_servicio: 'ALCANTARILLADO',
    });
    return res.status(200).json({ ok: true, data });
  }
  static async getAccionByTipoServicio(req, res) {
    console.log(res.validated);
    const data = await GetAccionByTipoServicioUseCase.execute({
      search: req.validated.query.search,
      tipo_servicio: 'ALCANTARILLADO',
      todos: false,
    });
    return res.status(200).json({ ok: true, data });
  }
}
