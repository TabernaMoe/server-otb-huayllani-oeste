import { GetAllUseCase } from './use-case/get-all.use-case.js';
import { CreateUseCase } from './use-case/create.use-case.js';
import { UpdateUseCase } from './use-case/update.use-case.js';
import { SocioServices as services } from './socios.services.js';

export class SocioController {
  static async getAll(req, res, next) {
    const data = await GetAllUseCase.execute();
    return res.status(200).json({ ok: true, data });
  }
  static async getSelect(req, res, next) {
    try {
      let search = req.query.search;

      search =
        search && search !== 'undefined' && search !== 'null'
          ? search.trim()
          : '';

      const result = await services.getSelect(search);

      return res.status(200).json({
        ok: true,
        message: 'Socios obtenidos correctamente',
        data: result,
      });
    } catch (e) {
      next(e);
    }
  }
  static async getId(req, res, next) {
    try {
      const { id } = req.params;

      const idNumber = Number(id);

      if (isNaN(idNumber) || !Number.isInteger(idNumber)) {
        const err = new Error('El id debe ser un número entero');
        throw err;
      }
      const dato = await services.getId(id);
      return res
        .status(200)
        .json({ ok: true, message: 'Socio obtenido correctamente', dato });
    } catch (e) {
      next(e);
    }
  }
  static async create(req, res, next) {
    const data = await CreateUseCase.execute({ payload: req.validated.body });
    return res.status(200).json({ ok: true, data });
  }
  static async update(req, res, next) {
    const data = await UpdateUseCase.execute({
      id: req.validated.params.id,
      payload: req.validated.body,
    });
    return res.status(200).json({ ok: true, data });
  }
  static async cambiarEstado(req, res, next) {
    try {
      const { id } = req.params;

      const idNumber = Number(id);

      if (isNaN(idNumber) || !Number.isInteger(idNumber)) {
        const err = new Error('El id debe ser un número entero');
        throw err;
      }
      const dataToggled = await services.cambiarEstado(id);
      return res.status(200).json({
        ok: true,
        ...dataToggled,
      });
    } catch (e) {
      next(e);
    }
  }
  static async getDetalle(req, res, next) {
    try {
      const { id } = req.params;
      const idNumber = Number(id);

      if (isNaN(idNumber) || !Number.isInteger(idNumber)) {
        const err = new Error('El id debe ser un número entero');
        throw err;
      }
      const data = await services.getDetalle(idNumber);

      return res
        .status(200)
        .json({ ok: true, message: 'Se obtuvo el perfil correctamente', data });
    } catch (e) {
      next(e);
    }
  }
}
