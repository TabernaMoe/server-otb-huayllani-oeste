import { Router } from 'express';
import LecturaRoutes from './lectura/routes.js';

const routes = new Router();

routes.use('/', LecturaRoutes);

export default routes;
