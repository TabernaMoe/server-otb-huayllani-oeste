import { Router } from 'express';
import { crearReciboSchema } from '../recibo/schemas.js';
import { AccionController } from '../../acciones/accion/controller.js';
import { accionQuery } from '../../acciones/accion/schema.js';
import { ReciboController } from '../recibo/controller.js';
import { asyncHandler } from '../../../utils/asyncHandler.js';
import { validateRequest } from '../../../middlewares/validateRequest.middlewares.js';

const routes = new Router();

routes
  .get(
    '/acciones',
    validateRequest({ querySchema: accionQuery }),
    asyncHandler(AccionController.getSelectByServicio),
  )
  .post(
    '/',
    validateRequest({ bodySchema: crearReciboSchema }),
    asyncHandler(ReciboController.create),
  );

export default routes;
