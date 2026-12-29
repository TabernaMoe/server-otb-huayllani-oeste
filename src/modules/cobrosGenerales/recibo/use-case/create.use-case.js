import { sequelize } from '../../../../config/database.js';
import { AccionRepository } from '../../../acciones/accion/repository.js';
import { CobroRepository } from '../../cobro/repository.js';
import { PeriodoRepository } from '../../../gestiones/periodo/periodo.repository.js';
import { PagoRepository } from '../../pago/respository.js';
import { PagoDetalleRepository } from '../../pagoDetalle/repository.js';
import { ReciboRepository } from '../../recibo/repository.js';

export class CreatUseCase {
  static async execute({ payload }) {
    return sequelize.transaction(async (t) => {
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

      const crearPago = await PagoRepository.create({
        payload: {
          monto_pagado: monto,
          metodo_pago: 'EFECTIVO',
        },
        transaction: t,
      });

      await PagoDetalleRepository.create({
        payload: {
          cobro_id: crearCobro.id,
          pago_id: crearPago.id,
          monto,
        },
        transaction: t,
      });
      const crearRecibo = await ReciboRepository.create({
        payload: {
          socio_id: buscarAccion.socio_id,
          accion_id: buscarAccion.id,
          pago_id: crearPago.id,
        },
        transaction,
      });
      return crearRecibo;
    });
  }
}
