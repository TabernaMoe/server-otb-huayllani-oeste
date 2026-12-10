import z from 'zod';
import {
  reqString,
  reqEnum,
  reqInteger,
} from '../../../validators/funcionesZod.js';

export const accionQuery = z.object({
  search: reqString({ label: 'search', required: false }),
  tipo_servicio: reqEnum({
    label: 'TipoServicio',
    required: false,
    values: ['AGUA', 'ALCANTARILLADO'],
  }),
});

export const getAllQuery = z.object({
  tipo_servicio: reqEnum({
    label: 'Tipo servicio',
    values: ['AGUA', 'ALCANTARILLADO'],
    required: false,
  }),
  calle_id: reqInteger('Calle', false),
  estado: reqEnum({
    label: 'Estado',
    values: ['ACTIVO', 'PASIVO', 'ANULADO', 'TRASPASO_A_ACCION_AGUA'],
    required: false,
  }),
  tarifa_id: reqInteger('Tarifa', false),
});

export const cambioNombreSchema = z
  .object({
    socio_nuevo_id: reqInteger('Socio nuevo'),

    accion_id: reqInteger('Accion'),

    // tipo_servicio: reqEnum({
    //   label: 'Tipo servicio',
    //   values: ['AGUA', 'ALCANTARILLADO'],
    // }),

    tipo: reqEnum({
      label: 'Tipo',
      values: ['AJENO', 'FAMILIAR'],
    }),

    monto: reqInteger('Monto', false).optional(),

    observacion: reqString({
      label: 'Observacion',
      min: 3,
    }),
  })
  .superRefine((data, ctx) => {
    if (data.tipo === 'AJENO') {
      if (data.monto == null) {
        ctx.addIssue({
          code: 'custom',
          path: ['monto'],
          message: 'El monto es obligatorio para un cambio ajeno',
        });
      } else if (data.monto <= 0) {
        ctx.addIssue({
          code: 'custom',
          path: ['monto'],
          message: 'El monto debe ser mayor a cero',
        });
      }
    }
  });
