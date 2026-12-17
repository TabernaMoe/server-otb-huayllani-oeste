import z from 'zod';
import {
  reqCelular,
  reqCi,
  reqExpedidoCi,
  reqString,
  reqGenero,
} from '../../validators/funcionesZod.js';
export const socioBaseSchema = z.object({
  cedula_identidad: reqString({ label: 'Cedula identidad' }),

  ci_expedido: reqExpedidoCi(),

  nombres: reqString({
    label: 'Nombre del socio',
    min: 3,
  }),

  primer_apellido: reqString({
    label: 'Primer apellido',
    min: 3,
  }),

  segundo_apellido: reqString({
    label: 'Segundo apellido',
    min: 3,
  }),

  numero_celular: reqCelular(),

  numero_telefono: reqCelular('Telefono', false),

  genero: reqGenero(),
});

export const socioSchema = socioBaseSchema.superRefine((data, ctx) => {
  const primerApellido = data.primer_apellido?.trim();
  const segundoApellido = data.segundo_apellido?.trim();
  if (!primerApellido && !segundoApellido) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['primer_apellido'],
      message: 'Debe ingresar al menos un apellido',
    });
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['segundo_apellido'],
      message: 'Debe ingresar al menos un apellido',
    });
  }
});
export const updateSocioSchema = socioBaseSchema.partial();
