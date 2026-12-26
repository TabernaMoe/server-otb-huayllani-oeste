import { Router } from 'express';
import { asyncHandler } from '../../../utils/asyncHandler.js';
import {
  idParamSchema,
  validateRequest,
  paginationQueryByTipoServicioSchema,
  searchQuerySchema,
} from '../../../middlewares/validateRequest.middlewares.js';
import { CambioNombreController } from './controller.js';
import { cambioNombreSchema } from './schema.js';
import { AccionController } from '../../acciones/accion/controller.js';
import { accionQuery } from '../accion/schema.js';

import { SocioController } from '../../socios/socios.controller.js';

const routes = new Router();

routes
  .get(
    '/',
    validateRequest({ querySchema: paginationQueryByTipoServicioSchema }),
    asyncHandler(CambioNombreController.getAll),
  )
  .get(
    '/socios',
    validateRequest({ querySchema: searchQuerySchema }),
    asyncHandler(SocioController.getSelect),
  )
  .get(
    '/acciones',
    validateRequest({ querySchema: accionQuery }),
    asyncHandler(AccionController.getSelectByServicio),
  )
  .post(
    '/',
    validateRequest({ bodySchema: cambioNombreSchema }),
    asyncHandler(CambioNombreController.create),
  );
export default routes;
