/* ==========================================================================
   OrdenarPor
   --------------------------------------------------------------------------
   El "Ordenar por" del catálogo. El orden lo resuelve el backend (parámetro
   sort de GET /products): así ordena todo el catálogo y no solo la página
   que se está viendo.
   ========================================================================== */

/** Las opciones. El value es lo que entiende el backend. */
const ORDENES = [
  { value: '', texto: 'Más relevantes' },
  { value: 'priceAsc', texto: 'Menor precio' },
  { value: 'priceDesc', texto: 'Mayor precio' },
  { value: 'nameAsc', texto: 'Nombre (A-Z)' },
];

function OrdenarPor({ orden, alCambiar }) {
  return (
    <label className="ordenar">
      Ordenar por:
      <select value={orden} onChange={(evento) => alCambiar(evento.target.value)}>
        {ORDENES.map((opcion) => (
          <option key={opcion.value} value={opcion.value}>
            {opcion.texto}
          </option>
        ))}
      </select>
    </label>
  );
}

export default OrdenarPor;
