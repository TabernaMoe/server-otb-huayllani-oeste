import { sequelize } from '../../../../config/database.js';
import { CambioNombreRepository } from '../respository.js';
import { AccionRepository } from '../../accion/repository.js';
import { SocioRepository } from '../../../socios/socio.repository.js';
import { PeriodoRepository } from '../../../gestiones/periodo/periodo.repository.js';
import { CobroRepository } from '../../../cobrosGenerales/cobro/repository.js';

export class CreateUseCase {
  static async execute({ payload }) {
    return sequelize.transaction(async (t) => {
      const {
        accion_id,
        socio_nuevo_id,
        tipo,
        tipo_servicio,
        monto,
        observacion,
      } = payload;

      const buscarAccion = await AccionRepository.getByIdByTipoServicio({
        id: accion_id,
        tipo_servicio,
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
        const err = new Error('No se encontro el socio');
        err.statusCode = 404;
        throw err;
      }

      const buscarSociosNuevo = await SocioRepository.getById({
        id: socio_nuevo_id,
        transaction: t,
      });
      if (!buscarSociosNuevo) {
        const err = new Error('No se encontro el socio nuevo');
        err.statusCode = 404;
        throw err;
      }

      const crearCambioNombre = await CambioNombreRepository.create({
        payload: {
          accion_id,
          socio_antiguo_id: buscarAccion.socio_id,
          socio_nuevo_id: buscarSociosNuevo.id,
          socio_antiguo_snapshot: `${buscarSocioAntiguo.cedula_identidad} ${buscarSocioAntiguo.nombres} ${buscarSocioAntiguo.primer_apellido} ${buscarSocioAntiguo.segundo_apellido}`,
          socio_nuevo_snapshot: `${buscarSociosNuevo.cedula_identidad} ${buscarSociosNuevo.nombres} ${buscarSociosNuevo.primer_apellido} ${buscarSociosNuevo.segundo_apellido}`,
          tipo,
          tipo_servicio,
          monto: tipo == 'AJENO' ? monto : 0,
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
      if (tipo == 'AJENO') {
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

        return crearCambioNombre;
      }
    });
  }
}
