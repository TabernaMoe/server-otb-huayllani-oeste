import z from 'zod';
import {
  reqEnum,
  reqString,
  reqInteger,
  reqDecimal,
} from '../../../validators/funcionesZod.js';

export const crearReciboSchema = z.object({
  accion_id: reqInteger('Accion'),
  concepto: reqString({ label: 'Conceto' }),
  descripcion: reqString({ label: 'Descripcion' }),
  monto: reqDecimal({ label: 'Monto' }),
});

export const SelectAccionSchema = z.object({
  tipo_servicio: reqEnum({
    label: 'Servicio',
    values: ['AGUA', 'ALCANTARILLADO'],
    required: false,
  }),
});
