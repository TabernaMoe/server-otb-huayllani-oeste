import { SocioRepository } from '../socio.repository.js';
import { UsuarioRepository } from '../../usuarios/repository.js';

export class ChangeStatusUseCase {
  static async execute({ id }) {
    const buscarSocio = await SocioRepository.getById({ id });
    if (!buscarSocio) {
      const err = new Error('No se encontro al socio');
      err.statusCoe = 404;
      throw err;
    }
    const buscarUsuario = await UsuarioRepository.getById({
      id: buscarSocio.user_id,
    });

    if (!buscarUsuario) {
      const err = new Error('No se encontro al usuario');
      err.statusCoe = 404;
      throw err;
    }

    const actualizarUsuario = await UsuarioRepository.update({
      id: buscarUsuario.id,
      payload: { estado: !buscarUsuario.estado },
    });

    if (!actualizarUsuario) {
      const err = new Error('No se encontro al usuario');
      err.statusCoe = 404;
      throw err;
    }

    return actualizarUsuario;
  }
}
