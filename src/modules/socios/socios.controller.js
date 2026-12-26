import { GetAllUseCase } from './use-case/get-all.use-case.js';
import { CreateUseCase } from './use-case/create.use-case.js';
import { UpdateUseCase } from './use-case/update.use-case.js';
import { GetByIdUseCase } from './use-case/get-by-id.use-case.js';
import { ChangeStatusUseCase } from './use-case/change-status.use-case.js';
import { GetSelectUseCase } from './use-case/get-select-.use-case.js';
import { GetSelectByCobroUseCase } from './use-case/get-select-from-cobros.use-case.js';

export class SocioController {
  static async getAll(req, res, next) {
    const data = await GetAllUseCase.execute();
    return res.status(200).json({ ok: true, data });
  }
  static async getById(req, res) {
    const data = await GetByIdUseCase.execute({ id: req.validated.params.id });
    return res.status(200).json({ ok: true, data });
  }
  static async getSelect(req, res) {
    const data = await GetSelectUseCase.execute({
      search: req.validated.query.search,
    });
    return res.status(200).json({ ok: true, data });
  }
  static async getSelectByCobro(req, res) {
    const data = await GetSelectByCobroUseCase.execute({
      search: req.validated.query.search,
    });
    return res.status(200).json({ ok: true, data });
  }
  static async create(req, res) {
    const data = await CreateUseCase.execute({ payload: req.validated.body });
    return res.status(200).json({ ok: true, data });
  }
  static async update(req, res) {
    const data = await UpdateUseCase.execute({
      id: req.validated.params.id,
      payload: req.validated.body,
    });
    return res.status(200).json({ ok: true, data });
  }
  static async cambiarEstado(req) {
    const data = await ChangeStatusUseCase.execute({
      id: req.validated.params.id,
    });
    return res.status(200).json({ ok: true, data });
  }
}
