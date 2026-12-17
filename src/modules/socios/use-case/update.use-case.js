import { sequelize } from '../../../config/database.js';
import { SocioRepository } from '../socio.repository.js';
import { UsuarioRepository } from '../../usuarios/repository.js';
import { getUsuario } from '../helper/getUsuario.js';

export class UpdateUseCase {
  static async execute({ id, payload }) {
    return sequelize.transaction(async (t) => {
      const buscarSocio = await SocioRepository.getById({ id, transaction: t });
      if (!buscarSocio) {
        const err = new Error('No se encontro al socio');
        err.statusCode = 404;
        throw err;
      }

      if (
        payload.cedula_identidad !== undefined &&
        payload.cedula_identidad !== buscarSocio.cedula_identidad
      ) {
        const buscarCi = await SocioRepository.getByCi({
          cedula_identidad: payload.cedula_identidad,
          transaction: t,
        });

        if (buscarCi) {
          const err = new Error(
            'Ya existe un socio con esa cedula de identidad',
          );
          err.statusCode = 409;
          throw err;
        }
      }
      // Verificar si se están editando los nombres o apellidos
      const editarUsuario = [
        'nombres',
        'primer_apellido',
        'segundo_apellido',
      ].some((campo) => Object.hasOwn(payload, campo));

      if (editarUsuario) {
        const datos = {
          ...buscarSocio,
          ...payload,
        };

        const nombreUsuario = getUsuario({
          nombres: datos.nombres,
          apellido_paterno: datos.primer_apellido,
          apellido_materno: datos.segundo_apellido,
        });

        if (!nombreUsuario) {
          const err = new Error('No se pudo generar el nombre de usuario');
          err.statusCode = 400;
          throw err;
        }

        const actualizarUsuario = await UsuarioRepository.update({
          id: buscarSocio.user_id,
          payload: {
            nombre_usuario: nombreUsuario,
          },
          transaction: t,
        });

        if (!actualizarUsuario) {
          const err = new Error('No se pudo actualizar el usuario');
          err.statusCode = 404;
          throw err;
        }
        const actualizarSocio = await SocioRepository.update({
          id,
          payload,
          transaction: t,
        });

        return actualizarSocio;
      }
    });
  }
}
