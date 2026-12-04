import { EgresosRespository } from '../repository.js';
import { CategoriaGastosRespository } from '../../categoriaGastos/repository.js';
import { BeneficiarioRepository } from '../../beneficiario/repository.js';
import { PeriodoRepository } from '../../../gestiones/periodo/periodo.repository.js';

export class UpdateUseCase {
  static async execute({ id, payload }) {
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
    console.log('***************');
    console.log(buscarEgreso);
    console.log('***************');
    console.log(buscarPeridoActivo);
    console.log('***************');

    if (buscarEgreso.periodo_id != buscarPeridoActivo.id) {
      const err = new Error(
        'No se puede editar un egreso de un periodo pasado',
      );
      err.statusCode = 409;
      throw err;
    }
    if (!payload?.categoria_egreso_id) {
      const buscarCategoria = await CategoriaGastosRespository.getById({
        id: payload.categoria_egreso_id,
      });
      if (!buscarCategoria) {
        const err = new Error('No se encontor el gasto');
        err.statusCode = 404;
        throw err;
      }
    }

    if (!payload?.beneficiario) {
      const buscarBeneficiario = await BeneficiarioRepository.getByName({
        nombre_beneficiario: payload.beneficiario,
      });

      if (!buscarBeneficiario) {
        await BeneficiarioRepository.create({
          payload: {
            nombre_beneficiario: payload.beneficiario,
          },
        });
      }
    }

    const data = await EgresosRespository.update({ id, payload });
    if (!data) {
      const err = new Error('No se encontro el egreso');
      err.statusCode = 500;
      throw err;
    }
    return data;
  }
}
