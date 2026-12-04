import { EgresosRespository } from '../repository.js';
import { PeriodoRepository } from '../../../gestiones/periodo/periodo.repository.js';

export class ChangeStatusUseCase {
  static async execute({ id }) {
    const buscarEgreso = await EgresosRespository.getById({ id });
    if (!buscarEgreso) {
      const err = new Error('No se encontro el egreso');
      err.statusCode = 500;
      throw err;
    }

    const buscarPeridoActivo = await PeriodoRepository.getPeriodoActual();
    if (!buscarPeridoActivo) {
      const err = new Error('No existe gestion activa');
      err.statusCode = 404;
      throw err;
    }

    if (buscarEgreso.periodo_id != buscarPeridoActivo.id) {
      const err = new Error(
        'No se puede editar un egreso de un periodo pasado',
      );
      err.statusCode = 409;
      throw err;
    }

    const data = await EgresosRespository.changeStatus({ id });
    if (!data) {
      const err = new Error('No se encontro el egreso');
      err.statusCode = 404;
      throw err;
    }
    return data;
  }
}
