import { Router } from 'express';

import { validateRequest } from '../../../middlewares/validateRequest.middlewares.js';
import { asyncHandler } from '../../../utils/asyncHandler.js';
import { egresoSchema } from './schema.js';
import { ReporteEgresoController } from './controller.js';

const routes = new Router();

routes.get(
  '/',
  validateRequest({ querySchema: egresoSchema }),
  asyncHandler(ReporteEgresoController.getEgresoByRangoFecha),
);
export default routes;
