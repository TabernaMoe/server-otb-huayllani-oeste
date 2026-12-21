import { Router } from 'express';
import { SocioController as controller } from './socios.controller.js';
import {
  idParamSchema,
  validateRequest,
} from '../../middlewares/validateRequest.middlewares.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { socioSchema, updateSocioSchema } from './socios.schema.js';

const routes = new Router();

routes.get('/', asyncHandler(controller.getAll));
routes.get(
  '/:id',
  validateRequest({ paramsSchema: idParamSchema }),
  asyncHandler(controller.getById),
);
routes.post(
  '/',
  validateRequest({ bodySchema: socioSchema }),
  asyncHandler(controller.create),
);
routes.patch(
  '/:id',
  validateRequest({
    bodySchema: updateSocioSchema,
    paramsSchema: idParamSchema,
  }),
  asyncHandler(controller.update),
);
routes.patch(
  '/cambiar-estado/:id',
  validateRequest({ paramsSchema: idParamSchema }),
  asyncHandler(controller.cambiarEstado),
);

export default routes;
