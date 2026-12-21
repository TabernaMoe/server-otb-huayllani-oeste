import z from 'zod';
import {
  reqCelular,
  reqCi,
  reqExpedidoCi,
  reqString,
  reqGenero,
} from '../../validators/funcionesZod.js';

const reqApellido = (label) =>
  z
    .string()
    .trim()
    .refine((value) => value === '' || value.length >= 3, {
      message: `${label} debe tener al menos 3 caracteres`,
    })
    .nullable()
    .optional();

export const socioBaseSchema = z.object({
  cedula_identidad: reqString({
    label: 'Cedula identidad',
  }),

  ci_expedido: reqExpedidoCi(),

  nombres: reqString({
    label: 'Nombre del socio',
    min: 3,
  }),

  primer_apellido: reqApellido('Primer apellido'),

  segundo_apellido: reqApellido('Segundo apellido'),

  numero_celular: reqCelular(),

  numero_telefono: reqCelular('Telefono', false),

  genero: reqGenero(),
});

export const socioSchema = socioBaseSchema.superRefine((data, ctx) => {
  const primerApellido = data.primer_apellido?.trim();
  const segundoApellido = data.segundo_apellido?.trim();

  if (!primerApellido && !segundoApellido) {
    ['primer_apellido', 'segundo_apellido'].forEach((campo) => {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: [campo],
        message: 'Debe ingresar al menos un apellido',
      });
    });
  }
});

export const updateSocioSchema = socioBaseSchema.partial();
