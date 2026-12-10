import { Router } from 'express';
import { AccionController } from '../../acciones/accion/controller.js';
import { getAllQuery } from '../../acciones/accion/schema.js';
import { validateRequest } from '../../../middlewares/validateRequest.middlewares.js';
import { asyncHandler } from '../../../utils/asyncHandler.js';
import { TaricaController } from '../../tarifa/tarifa.controller.js';
import { CalleRamalController } from '../../calleRamal/calleRamal.controller.js';

const routes = new Router();

routes
  .get(
    '/',
    validateRequest({ querySchema: getAllQuery }),
    asyncHandler(AccionController.getAll),
  )
  .get('/tarifa', asyncHandler(TaricaController.getSelect))
  .get('/calle', asyncHandler(CalleRamalController.getSelect));

export default routes;
