import { GetAllUseCase } from './use-case/get-all.use-case.js';
import { CreateUseCase } from './use-case/create.use-case.js';

export class CambioNombreController {
  static async getAll(req, res) {
    const data = await GetAllUseCase.execute({
      limit: req.validated.query.limit,
      page: req.validated.query.page,
      search: req.validated.query.search,
      tipo_servicio: req.validated.query.tipo_servicio,
    });

    return res.status(200).json({ ok: true, data });
  }
  static async create(req, res) {
    const data = await CreateUseCase.execute({ payload: req.validated.body });
    return res.status(200).json({ ok: true, data });
  }
}
