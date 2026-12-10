import { Router } from 'express';
import CobroRoutes from './cobros/routes.js';
import ReciboRoutes from './recibos/routes.js';
import AccionRoutes from './acciones/routes.js';
import EgresosRoutes from './egreso/routes.js';

const routes = new Router();

routes
  .use('/cobro', CobroRoutes)
  .use('/recibo', ReciboRoutes)
  .use('/accion', AccionRoutes)
  .use('/egresos', EgresosRoutes);

export default routes;
