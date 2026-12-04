import { Router } from 'express';
import { asyncHandler } from '../../../utils/asyncHandler.js';
import { EgresosController } from './controller.js';
import { CategoriaGastoController } from '../categoriaGastos/controller.js';
import { BeneficiarioController } from '../beneficiario/controller.js';
import { EgresoSchema, EgresoUpdateSchema } from './schema.js';
import {
  idParamSchema,
  validateRequest,
  searchQuerySchema,
} from '../../../middlewares/validateRequest.middlewares.js';

const routes = new Router();

routes
  .get('/', asyncHandler(EgresosController.getAll))
  .get(
    '/select-categoria-gastos',
    asyncHandler(CategoriaGastoController.getSelect),
  )
  .get(
    '/beneficiarios',
    validateRequest({ querySchema: searchQuerySchema }),
    asyncHandler(BeneficiarioController.getAllByName),
  )
  .get(
    '/:id',
    validateRequest({ paramsSchema: idParamSchema }),
    asyncHandler(EgresosController.getById),
  )
  .post(
    '/',
    validateRequest({ bodySchema: EgresoSchema }),
    asyncHandler(EgresosController.create),
  )

  .patch(
    '/cambiar-estado/:id',
    validateRequest({
      paramsSchema: idParamSchema,
    }),
    asyncHandler(EgresosController.changeStatus),
  )
  .patch(
    '/:id',
    validateRequest({
      paramsSchema: idParamSchema,
      bodySchema: EgresoUpdateSchema,
    }),
    asyncHandler(EgresosController.update),
  );

export default routes;
