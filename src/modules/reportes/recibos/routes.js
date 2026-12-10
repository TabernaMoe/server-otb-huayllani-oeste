import { Router } from 'express';
import { validateRequest } from '../../../middlewares/validateRequest.middlewares.js';
import { asyncHandler } from '../../../utils/asyncHandler.js';
import { recibosBySocioSchema, recibosByAccionSchema } from './schema.js';
import { ReciboReporteController } from './controller.js';

import { AccionController } from '../../acciones/accion/controller.js';
import { accionQuery } from '../../acciones/accion/schema.js';
import { SocioController } from '../../socios/socios.controller.js';
import { CalleRamalController } from '../../calleRamal/calleRamal.controller.js';

const routes = new Router();

routes
  .get(
    '/socios',
    validateRequest({ querySchema: recibosBySocioSchema }),
    asyncHandler(ReciboReporteController.getRecibosBySocioByRangoFecha),
  )
  .get('/select-socios', SocioController.getSelect)
  .get('/select-calles', CalleRamalController.getSelect)
  .get(
    '/acciones',
    validateRequest({ querySchema: recibosByAccionSchema }),
    asyncHandler(ReciboReporteController.getRecibosByAccionByRangoFecha),
  )
  .get(
    '/select-acciones',
    validateRequest({ querySchema: accionQuery }),
    asyncHandler(AccionController.getSelectByServicio),
  );

export default routes;
