import z from 'zod';
import {
  reqString,
  reqDecimal,
  reqEnum,
} from '../../../../validators/funcionesZod.js';

export const detalleAccionSchema = z.object({
  nombre_accion: reqString({
    label: 'Nombre de calle',
    min: 3,
    max: 100,
  }),
  precio_accion: reqDecimal('Precio accion'),
  tipo_cobro: reqEnum({
    label: 'Tipo de cobro',
    values: ['UNICO', 'MENSUAL'],
  }),
});

export const detalleAccionUpdateSchema = detalleAccionSchema.partial();
