import { Router } from 'express';
import { asyncHandler } from '../../../utils/asyncHandler.js';
import {
  idParamSchema,
  searchQuerySchema,
  validateRequest,
} from '../../../middlewares/validateRequest.middlewares.js';
import { CobroController } from './controller.js';
import { CobroQuery, PagarSchema } from './schemas.js';
import { AccionController } from '../../acciones/accion/controller.js';
import { accionQuery } from '../../acciones/accion/schema.js';
import { SocioController } from '../../socios/socios.controller.js';

const routes = new Router();

routes
  .get(
    '/acciones',
    validateRequest({ querySchema: accionQuery }),
    asyncHandler(AccionController.getSelectByServicio),
  )
  .get(
    '/socios',
    validateRequest({ querySchema: searchQuerySchema }),
    asyncHandler(SocioController.getSelectByCobro),
  )
  .get(
    '/socios/:id',
    validateRequest({ paramsSchema: idParamSchema, querySchema: CobroQuery }),
    asyncHandler(CobroController.getCobrosBySocio),
  )
  .get(
    '/accion/:id',
    validateRequest({ paramsSchema: idParamSchema, querySchema: CobroQuery }),
    asyncHandler(CobroController.getCobrosByAccion),
  )
  .post(
    '/pagar',
    validateRequest({ bodySchema: PagarSchema }),
    asyncHandler(CobroController.pagar),
  );

export default routes;
