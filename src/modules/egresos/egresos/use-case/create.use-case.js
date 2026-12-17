import { EgresosRespository } from '../repository.js';
import { CategoriaGastosRespository } from '../../categoriaGastos/repository.js';
import { BeneficiarioRepository } from '../../beneficiario/repository.js';
import { PeriodoRepository } from '../../../gestiones/periodo/periodo.repository.js';

export class CreateUseCase {
  static async execute({ payload }) {
    const buscarCategoria = await CategoriaGastosRespository.getById({
      id: payload.categoria_egreso_id,
    });
    if (!buscarCategoria) {
      const err = new Error('No se encontor el gasto');
      err.statusCode = 404;
      throw err;
    }

    const buscarUltimoIngreso = await EgresosRespository.getUltimoEgreso();

    const ultimaFechaRegistrada = buscarUltimoIngreso
      ? new Date(buscarUltimoIngreso.fecha)
      : null;

    const fechaARegistrar = new Date(payload.fecha);

    if (buscarUltimoIngreso && fechaARegistrar < ultimaFechaRegistrada) {
      const err = new Error(
        'El egreso debe ser mayor a la ultima fecha registradad',
      );
      err.statusCode = 404;
      throw err;
    }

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

    const buscarPeriodoActivo = await PeriodoRepository.getPeriodoActual();
    if (!buscarPeriodoActivo) {
      const err = new Error('No existe gestion activa');
      err.statusCode = 404;
      throw err;
    }
    const data = await EgresosRespository.create({
      payload: { ...payload, periodo_id: buscarPeriodoActivo.id },
    });
    return data;
  }
}
