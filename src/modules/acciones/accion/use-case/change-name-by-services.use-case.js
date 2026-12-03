import { AccionRepository } from '../repository.js';
import { CambioNombreRepository } from '../../cambioNombre/cambioNombre.respository.js';
import { SocioRepository } from '../../../socios/socio.repository.js';
import { CobroRepository } from '../../../cobrosGenerales/cobro/repository.js';
import { PeriodoRepository } from '../../../gestiones/periodo/periodo.repository.js';
import { sequelize } from '../../../../config/database.js';

export class ChangeNameByServiceUseCase {
  static async execute({ payload, tipo_servicio }) {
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

      if (!buscarSocioAntiguo) {
        const err = new Error('No se encontro el socio antiguo');
        err.statusCode = 404;
        throw err;
      }

      if (buscarAccion.socio_id === socio_nuevo_id) {
        const err = new Error('El socio nuevo ya es propietario de la acción');
        err.statusCode = 409;
        throw err;
      }

      if (tipo == 'FAMILIAR') {
        const createCambioNomnre = await CambioNombreRepository.create({
          payload: {
            accion_id,
            socio_antiguo_id: buscarAccion.socio_id,
            socio_nuevo_id: buscarSociosNuevo.id,
            socio_antiguo_snapshot: `${buscarSocioAntiguo.ci_socio} ${buscarSocioAntiguo.nombres} ${buscarSocioAntiguo.primer_apellido} ${buscarSocioAntiguo.segundo_apellido}`,
            socio_nuevo_snapshot: `${buscarSociosNuevo.ci_socio} ${buscarSociosNuevo.nombres} ${buscarSociosNuevo.primer_apellido} ${buscarSociosNuevo.segundo_apellido}`,
            tipo,
            tipo_servicio,
            monto: 0,
            observacion,
          },
          transaction: t,
        });

        const actualizarAccion = await AccionRepository.update({
          id: accion_id,
          payload: {
            socio_id: socio_nuevo_id,
          },
          transaction: t,
        });

        if (!actualizarAccion) {
          const err = new Error('No se encontor la accion');
          err.statusCode = 404;
          throw err;
        }
        return createCambioNomnre;
      }
      if (tipo == 'AJENO') {
        const createCambioNomnre = await CambioNombreRepository.create({
          payload: {
            accion_id,
            socio_antiguo_id: buscarAccion.socio_id,
            socio_nuevo_id: buscarSociosNuevo.id,
            socio_antiguo_snapshot: `${buscarSocioAntiguo.ci_socio} ${buscarSocioAntiguo.nombres} ${buscarSocioAntiguo.primer_apellido} ${buscarSocioAntiguo.segundo_apellido}`,
            socio_nuevo_snapshot: `${buscarSociosNuevo.ci_socio} ${buscarSociosNuevo.nombres} ${buscarSociosNuevo.primer_apellido} ${buscarSociosNuevo.segundo_apellido}`,
            tipo,
            tipo_servicio,
            monto,
            observacion,
          },
          transaction: t,
        });

        const actualizarAccion = await AccionRepository.update({
          id: accion_id,
          payload: {
            socio_id: socio_nuevo_id,
          },
          transaction: t,
        });

        if (!actualizarAccion) {
          const err = new Error('No se encontor la accion');
          err.statusCode = 404;
          throw err;
        }

        const periodoActual = await PeriodoRepository.getPeriodoActual({
          transaction: t,
        });
        if (!periodoActual) {
          const err = new Error('No existe gestion activa');
          err.statusCode = 404;
          throw err;
        }

        await CobroRepository.create({
          payload: {
            socio_id: socio_nuevo_id,
            accion_id,
            periodo_id: periodoActual.id,
            tipo_cobro:
              tipo_servicio == 'AGUA'
                ? 'CAMBIO_NOMBRE_ACCION_AGUA'
                : 'CAMBIO_NOMBRE_ACCION_ALCANTARILLADO',
            concepto: `CAMBIO DE NOMBRE ACCION ${tipo_servicio == 'AGUA' ? 'AGUA' : 'ALCANTARILLADO'}`,
            descripcion: `CAMBIO DE NOMBRE DE ${buscarSocioAntiguo.ci_socio} ${buscarSocioAntiguo.nombres} ${buscarSocioAntiguo.primer_apellido} ${buscarSocioAntiguo.segundo_apellido} A ${buscarSociosNuevo.ci_socio} ${buscarSociosNuevo.nombres} ${buscarSociosNuevo.primer_apellido} ${buscarSociosNuevo.segundo_apellido}`,
            monto_total: monto,
            saldo: monto,
          },
          transaction: t,
        });

        return createCambioNomnre;
      }
    });
  }
}
