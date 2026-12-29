import { Router } from 'express';
import { AccionController } from '../../acciones/accion/controller.js';
import { accionQuery } from '../../acciones/accion/schema.js';
import { CobroController } from '../cobro/controller.js';
import { asyncHandler } from '../../../utils/asyncHandler.js';
import { validateRequest } from '../../../middlewares/validateRequest.middlewares.js';
import { crearCobroSchema } from '../cobro/schemas.js';

const routes = new Router();

routes
  .get(
    '/acciones',
    validateRequest({ querySchema: accionQuery }),
    asyncHandler(AccionController.getSelectByServicio),
  )
  .post(
    '/',
    validateRequest({ bodySchema: crearCobroSchema }),
    asyncHandler(CobroController.create),
  );

export default routes;
