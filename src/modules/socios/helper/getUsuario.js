export function getUsuario({ nombres, apellido_paterno, apellido_materno }) {
  const apellidoUsuario = apellido_paterno?.trim() || apellido_materno?.trim();

  if (!nombres?.trim() || !apellidoUsuario) {
    return null;
  }

  const primerNombre = nombres.trim().split(/\s+/)[0];

  return `${primerNombre}.${apellidoUsuario}`.toLowerCase();
}
