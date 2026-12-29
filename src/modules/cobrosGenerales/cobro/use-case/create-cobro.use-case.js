import { AccionRepository } from '../../../acciones/accion/repository.js';
import { CobroRepository } from '../repository.js';
import { PeriodoRepository } from '../../../gestiones/periodo/periodo.repository.js';

import { sequelize } from '../../../../config/database.js';

export class CreateCobroUseCase {
  static async execute({ payload }) {
    const { accion_id, concepto, descripcion, monto } = payload;
    const buscarAccion = await AccionRepository.getById({
      id: accion_id,
    });
    if (!buscarAccion) {
      const err = new Error('No se encontro la accion');
      err.statusCode = 404;
      throw err;
    }

    const buscarPeridoActivo = await PeriodoRepository.getPeriodoActual();

    const crearCobro = await CobroRepository.create({
      payload: {
        socio_id: buscarAccion.socio_id,
        accion_id: buscarAccion.id,
        periodo_id: buscarPeridoActivo.id,
        tipo_cobro: 'OTRO',
        concepto,
        descripcion,
        monto_total: monto,
        saldo: monto,
      },
    });

    return crearCobro;
  }
}
