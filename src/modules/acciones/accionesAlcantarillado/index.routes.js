import { Router } from 'express';
import AccionRoutes from './accion/routes.js';
import DetalleAccionRoutes from './detalleAccion/route.js';
import CambioNombreRoutes from './cambioNombre/routes.js';

const routes = new Router();

routes
  .use('/detalle', DetalleAccionRoutes)
  .use('/cambio-nombre', CambioNombreRoutes)
  .use('/', AccionRoutes);

export default routes;
