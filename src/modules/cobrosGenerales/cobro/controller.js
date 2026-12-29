import { CreateCobroUseCase } from './use-case/create-cobro.use-case.js';
import { GetCobrosBySocioUseCase } from './use-case/get-cobros-by-socio-use-case.js';
import { GetCobrosByAccionUseCase } from './use-case/get-cobros-by-accion.use-case.js';
import { PagarUseCase } from './use-case/pagar.use-case.js';

export class CobroController {
  static async create(req, res) {
    const data = await CreateCobroUseCase.execute({
      payload: req.validated.body,
    });
    return res.status(200).json({ ok: true, data });
  }
  static async getCobrosBySocio(req, res) {
    const data = await GetCobrosBySocioUseCase.execute({
      socio_id: req.validated.params.id,
      tipo_cobro: req.validated.query.tipo_cobro,
    });
    return res.status(200).json({ ok: true, data });
  }
  static async getCobrosByAccion(req, res) {
    const data = await GetCobrosByAccionUseCase.execute({
      accion_id: req.validated.params.id,
      tipo_cobro: req.validated.query.tipo_cobro,
    });
    return res.status(200).json({ ok: true, data });
  }
  static async pagar(req, res) {
    const data = await PagarUseCase.execute({
      metodo_pago: req.validated.body.metodo_pago,
      monto: req.validated.body.monto,
      cobros: req.validated.body.cobros,
    });
    return res.status(201).json({ ok: true, data });
  }
}
