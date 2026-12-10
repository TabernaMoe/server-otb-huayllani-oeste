import { z } from 'zod';
import { reqFecha, reqBoolean } from '../../../validators/funcionesZod.js';

export const egresoSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().optional(),
  estado: reqBoolean({ label: 'Estado', required: false }),
  fecha_final: reqFecha('Fecha finals', false),
  fecha_inicio: reqFecha('Fecha inicio', false),
});
