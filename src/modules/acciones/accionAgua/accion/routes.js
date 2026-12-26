import { Router } from 'express';
import { asyncHandler } from '../../../../utils/asyncHandler.js';
import {
  idParamSchema,
  validateRequest,
  searchQuerySchema,
} from '../../../../middlewares/validateRequest.middlewares.js';
import { AccionAguaController } from './controller.js';
import { accionSchema, accionUpdateSchema } from './schema.js';
import { SocioController } from '../../../socios/socios.controller.js';
import { TaricaController } from '../../../tarifa/tarifa.controller.js';
import { CalleRamalController } from '../../../calleRamal/calleRamal.controller.js';
import { ControllerTipoAccion } from '../tipoAccion/controller.js';
import { DetalleAccionController } from '../detalleAccion/controller.js';
//

import { AccionController } from '../../accion/controller.js';
const routes = new Router();

routes
  .get('/', asyncHandler(AccionAguaController.getAll))
  .get(
    '/socios',
    validateRequest({ querySchema: searchQuerySchema }),
    asyncHandler(SocioController.getSelect),
  )
  .get('/tarifas', TaricaController.getSelect)
  .get('/calles', asyncHandler(CalleRamalController.getSelect))
  .get('/tipos-accion', asyncHandler(ControllerTipoAccion.getSelect))
  .get(
    '/detalles-accion/:id',
    validateRequest({ paramsSchema: idParamSchema }),
    asyncHandler(DetalleAccionController.getSelectBytipo),
  )
  .get(
    '/:id',
    validateRequest({ paramsSchema: idParamSchema }),
    asyncHandler(AccionAguaController.getById),
  )
  .post(
    '/',
    validateRequest({ bodySchema: accionSchema }),
    asyncHandler(AccionAguaController.create),
  )
  .patch(
    '/:id',
    validateRequest({
      bodySchema: accionUpdateSchema,
      paramsSchema: idParamSchema,
    }),
    asyncHandler(AccionAguaController.update),
  );

export default routes;
