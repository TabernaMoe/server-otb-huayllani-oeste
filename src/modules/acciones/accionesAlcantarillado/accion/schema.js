import z from 'zod';
import {
  reqString,
  reqArrayInteger,
  reqIntegerSelect,
  reqIntegerId,
  reqEnum,
  reqDecimal,
} from '../../../../validators/funcionesZod.js';

export const accionSchema = z.object({
  socio_id: reqIntegerSelect('Socio'),
  calle_id: reqIntegerSelect('Calle'),
  //
  direccion: reqString({
    label: 'Dirección',
    min: 5,
    max: 255,
  }),
  observacion: reqString({
    label: 'Dirección',
    min: 5,
    max: 255,
    required: false,
  }),

  detallesAccion: reqArrayInteger(),
  estado: reqEnum({
    label: 'Estado',
    values: ['ACTIVO', 'ANULADO'],
  }),
});

export const accionUpdateSchema = z.object({
  calle_id: reqIntegerSelect('Calle', false),
  tarifa_id: reqIntegerSelect('Tarifa', false),
  nro_medidor: reqString({ label: 'Nro medidor', min: 3, required: false }),
  //
  direccion: reqString({
    label: 'Dirección',
    min: 5,
    max: 255,
    required: false,
  }),
  observacion: reqString({
    label: 'Dirección',
    min: 5,
    max: 255,
    required: false,
  }),
  detallesAccion: reqArrayInteger('Detalles accion', false),

  estado: reqEnum({
    label: 'Estado',
    values: ['ACTIVO', 'ANULADO'],
    required: false,
  }),
});

export const cambioNombreSchema = z.object({
  accion_id: reqIntegerId({ label: 'Accion' }),
  socio_nuevo_id: reqIntegerId({ label: 'Socio Nuevo' }),
  tipo: reqEnum({ label: 'tipo', values: ['FAMILIAR', 'AJENO'] }),
  observacion: reqString({
    label: 'Observacion',
  }),
  monto: reqDecimal(),
});
