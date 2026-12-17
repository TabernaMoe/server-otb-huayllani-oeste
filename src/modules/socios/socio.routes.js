import { Router } from 'express';
import { SocioController as controller } from './socios.controller.js';
import {
  idParamSchema,
  validateRequest,
} from '../../middlewares/validateRequest.middlewares.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { validateSchema } from '../../middlewares/validateSchema.middlewares.js';
import { socioSchema, updateSocioSchema } from './socios.schema.js';
import { checkPermiss } from '../../middlewares/auth.middlewares.js';

const routes = new Router();

routes.get('/', asyncHandler(controller.getAll));
routes.get('/:id', controller.getId);
routes.get('/detalle/:id', controller.getDetalle);

routes.post(
  '/',
  validateRequest({ bodySchema: socioSchema }),
  asyncHandler(controller.create),
);
routes.patch(
  '/:id',
  validateRequest({ bodySchema: socioSchema, paramsSchema: idParamSchema }),
  asyncHandler(controller.update),
);
routes.patch('/cambiar-estado/:id', controller.cambiarEstado);

export default routes;
