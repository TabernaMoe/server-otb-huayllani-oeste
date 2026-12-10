import { z } from 'zod';
import {
  reqEnum,
  reqFecha,
  reqBoolean,
  reqInteger,
} from '../../../validators/funcionesZod.js';

export const recibosBySocioSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().optional(),
  tipo_cobro: reqEnum({
    label: 'tipo cobro',
    required: false,
    values: [
      'ACCION_AGUA',
      'ACCION_ALCANTARILLADO',
      'CAMBIO_NOMBRE_ACCION_AGUA',
      'CAMBIO_NOMBRE_ACCION_ALCANTARILLADO',
      'ASAMBLEA',
      'MULTA',
      'MANTENIMIENTO_ALCANTARILLADO',
      'MANTENIMIENTO_AGUA',
      'LECTURA_AGUA',
    ],
  }),
  estado: reqBoolean({ label: 'Estado', required: false }),
  fecha_inicio: reqFecha('Fecha inicio', false),
  fecha_final: reqFecha('Fecha finals', false),
  socio_id: reqInteger('Socio', false),
  calle_id: reqInteger('Calle', false),
  tipo_accion: reqEnum({
    label: 'Tipo accion',
    required: false,
    values: ['AGUA', 'ALCANTARILLADO'],
  }),
});

export const recibosByAccionSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().optional(),
  tipo_cobro: reqEnum({
    label: 'tipo cobro',
    required: false,
    values: [
      'ACCION_AGUA',
      'ACCION_ALCANTARILLADO',
      'CAMBIO_NOMBRE_ACCION_AGUA',
      'CAMBIO_NOMBRE_ACCION_ALCANTARILLADO',
      'ASAMBLEA',
      'MULTA',
      'MANTENIMIENTO_ALCANTARILLADO',
      'MANTENIMIENTO_AGUA',
      'LECTURA_AGUA',
    ],
  }),
  estado: reqBoolean({ label: 'Estado', required: false }),
  fecha_inicio: reqFecha('Fecha inicio', false),
  fecha_final: reqFecha('Fecha finals', false),
  accion_id: reqInteger('Accion', false),
  calle_id: reqInteger('Calle', false),
  tipo_accion: reqEnum({
    label: 'Tipo accion',
    required: false,
    values: ['AGUA', 'ALCANTARILLADO'],
  }),
});


