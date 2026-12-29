import {
  reqArrayInteger,
  reqDecimal,
  reqEnum,
  reqInteger,
  reqString,
} from '../../../validators/funcionesZod.js';
import z from 'zod';

export const crearCobroSchema = z.object({
  accion_id: reqInteger('Accion'),
  concepto: reqString({ label: 'Conceto' }),
  descripcion: reqString({ label: 'Descripcion' }),
  monto: reqDecimal({ label: 'Monto' }),
});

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
