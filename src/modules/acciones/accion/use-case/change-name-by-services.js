import { AccionRepository } from '../repository.js';
import { CambioNombreRepository } from '../../cambioNombre/cambioNombre.respository.js';
import { SocioRepository } from '../../../socios/socio.repository.js';
import { sequelize } from '../../../../config/database.js';

export class ChangeNameByServiceUseCase {
  static async execute({ payload }) {
    return sequelize.transaction(async (t) => {
      const { socio_nuevo_id, accion_id, tipo, monto, observacion } = payload;

      const buscarSociosNuevo = await SocioRepository.getById({
        id: socio_nuevo_id,
        transaction: t,
      });
      if (!buscarSociosNuevo) {
        const err = new Error('No se encontro al socio nuevo');
        err.statusCode = 404;
        throw err;
      }
      const buscarAccion = await AccionRepository.getById({
        id: accion_id,
        transaction: t,
      });
      if (!buscarAccion) {
        const err = new Error('No se encontro la accion');
        err.statusCode = 404;
        throw err;
      }
      const buscarSocioAntiguo = await SocioRepository.getById({
        id: buscarAccion.socio_id,
        transaction: t,
      });
      if (tipo == 'FAMILIAR') {
        const createCambioNomnre = await CambioNombreRepository.create({
          payload: {
            accion_id,
            socio_antiguo_id: buscarAccion.socio_id,
            socio_nuevo_id: buscarSociosNuevo.socio_id,
            socio_antiguo_snapshot: `${buscarSocioAntiguo.ci_socio} ${buscarSocioAntiguo.nombres} ${buscarSocioAntiguo.primer_apellido} ${buscarSocioAntiguo.segundo_apellido}`,
            socio_nuevo_snapshot: `${buscarSociosNuevo.ci_socio} ${buscarSociosNuevo.nombres} ${buscarSociosNuevo.primer_apellido} ${buscarSociosNuevo.segundo_apellido}`,
            tipo,
            monto: 0,
            observacion,
          },
          transaction: t,
        });
        return createCambioNomnre;
      }
      if (tipo == 'AJENO') {
        const createCambioNomnre = await CambioNombreRepository.create({
          payload: {
            accion_id,
            socio_antiguo_id: buscarAccion.socio_id,
            socio_nuevo_id: buscarSociosNuevo.socio_id,
            socio_antiguo_snapshot: `${buscarSocioAntiguo.ci_socio} ${buscarSocioAntiguo.nombres} ${buscarSocioAntiguo.primer_apellido} ${buscarSocioAntiguo.segundo_apellido}`,
            socio_nuevo_snapshot: `${buscarSociosNuevo.ci_socio} ${buscarSociosNuevo.nombres} ${buscarSociosNuevo.primer_apellido} ${buscarSociosNuevo.segundo_apellido}`,
            tipo,
            monto,
            observacion,
          },
          transaction: t,
        });

        return createCambioNomnre;
      }
    });
  }
}
