import {
  reqArrayInteger,
  reqDecimal,
  reqEnum,
} from '../../../validators/funcionesZod.js';
import z from 'zod';

export const CobroQuery = z.object({
  tipo_cobro: reqEnum({
    label: 'Tipo cobro',
    values: [
      'TODOS',
      'ACCION_ALCANTARILLADO',
      'ACCION_AGUA',
      'MULTA',
      'ASAMBLEA',
      'LECTURA_AGUA',
    ],
  }),
});

export const PagarSchema = z.object({
  metodo_pago: reqEnum({ label: 'Metodo de pago', values: ['EFECTIVO', 'QR'] }),
  monto: reqDecimal({ label: 'Monto' }),
  cobros: reqArrayInteger('Cobros'),
});
