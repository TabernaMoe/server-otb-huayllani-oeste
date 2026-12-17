import { sequelize } from '../../../config/database.js';
import { SocioRepository } from '../socio.repository.js';
import { UsuarioRepository } from '../../usuarios/repository.js';
import { getUsuario } from '../helper/getUsuario.js';
import bcrypt from 'bcrypt';

export class CreateUseCase {
  static async execute({ payload }) {
    return sequelize.transaction(async (t) => {
      const buscarCi = await SocioRepository.getByCi({
        cedula_identidad: payload.cedula_identidad,
        transaction: t,
      });
      if (buscarCi) {
        const err = new Error('Ya existe un socio con esa cedula de identidad');
        err.statusCode = 404;
        throw err;
      }

      const nombreUsuario = getUsuario({
        apellido_paterno: payload?.primer_apellido,
        apellido_materno: payload?.segundo_apellido,
        nombres: payload.nombres,
      });

      const hahs = await bcrypt.hash(payload.cedula_identidad, 12);

      const crearUsuario = await UsuarioRepository.create({
        payload: {
          nombre_usuario: nombreUsuario,
          contrasenia_usuario: hahs,
          rol_id: 2,
        },
        transaction: t,
      });

      const crearPersona = await SocioRepository.create({
        payload: {
          ...payload,

          user_id: crearUsuario.id,
        },
        transaction: t,
      });

      return crearPersona;
    });
  }
}
