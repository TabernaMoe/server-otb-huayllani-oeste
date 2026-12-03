import { Router } from 'express';
import { asyncHandler } from '../../../../utils/asyncHandler.js';
import {
  idParamSchema,
  validateRequest,
  paginationQuerySchema,
  searchQuerySchema,
} from '../../../../middlewares/validateRequest.middlewares.js';
import { CambiarNombreController } from './controller.js';
import { cambioNombreSchema } from '../../accion/schema.js';
import { SocioController } from '../../../socios/socios.controller.js';

const routes = new Router();

routes
  .get(
    '/',
    validateRequest({ querySchema: paginationQuerySchema }),
    asyncHandler(CambiarNombreController.getAll),
  )
  .get(
    '/acciones',
    validateRequest({ querySchema: searchQuerySchema }),
    asyncHandler(CambiarNombreController.getAccionByTipoServicio),
  )
  .get('/socios', SocioController.getSelect)
  .post(
    '/',
    validateRequest({ bodySchema: cambioNombreSchema }),
    asyncHandler(CambiarNombreController.changeNameByService),
  );

export default routes;
