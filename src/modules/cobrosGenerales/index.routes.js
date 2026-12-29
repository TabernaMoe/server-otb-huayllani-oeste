import { Router } from 'express';
import ReciboRoutes from './recibo/routes.js';
import CobroRoutes from './cobro/routes.js';
import CobroUniversalRoutes from './cobro-universal/routes.js';
import ReciboUniversalRouts from './recibo-universal/routes.js';

const routes = new Router();

routes
  .use('/recibos', ReciboRoutes)
  .use('/recibo-uniserval')
  .use('/', CobroRoutes)
  .use('/universal', CobroUniversalRoutes);

export default routes;
