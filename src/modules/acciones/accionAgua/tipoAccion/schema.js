import z from 'zod';
import { reqString } from '../../../../validators/funcionesZod.js';

export const tipoAccionSchema = z.object({
  nombre_tipo_accion: reqString({
    label: 'Nombre tip accion',
    min: 3,
    max: 100,
  }),
});
