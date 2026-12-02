/* ==========================================================================
   Panel de la tienda: categorías
   --------------------------------------------------------------------------
   Las categorías las define la tienda: son las que después usa el filtro del
   catálogo y las que se eligen al publicar un producto.

   El backend no tiene endpoint para modificar ni borrar una categoría, y tiene
   sentido: si se borrara una categoría que ya tiene productos, esos productos
   quedarían huérfanos. Así que desde acá se listan y se crean nuevas.

   Las categorías vienen del categoriasSlice. Cuando se crea una, el slice la
   agrega a la lista y aparece enseguida en todos lados: los chips del
   catálogo, el pie y el formulario de productos.
   ========================================================================== */

import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Aviso from '../../components/Aviso';
import FormularioCategoria from '../../components/FormularioCategoria';
import ListaCategorias from '../../components/ListaCategorias';
import { cargarCategorias, crearCategoria } from '../../store/categoriasSlice';
import { avisar } from '../../store/avisosSlice';

function AdminCategorias() {
  const {
    lista: categorias,
    cargadas,
    error: errorCarga,
    creando: enviando,
  } = useSelector((state) => state.categorias);
  const dispatch = useDispatch();

  // Lo que se escribe y el error de validación son de este formulario.
  const [descripcion, setDescripcion] = useState('');
  const [errorFormulario, setError] = useState('');

  const cargando = !cargadas && !errorCarga;
  const error = errorFormulario || errorCarga;

  useEffect(() => {
    dispatch(cargarCategorias());
  }, [dispatch]);

  async function crear(evento) {
    evento.preventDefault();

    const texto = descripcion.trim();

    if (texto === '') {
      setError('Escribí el nombre de la categoría.');
      return;
    }

    // El backend rechaza las categorías repetidas con una excepción propia.
    // Lo chequeamos acá también para avisar sin tener que ir y volver.
    const repetida = categorias.some(
      (categoria) => categoria.description.toLowerCase() === texto.toLowerCase(),
    );

    if (repetida) {
      setError(`Ya existe la categoría "${texto}".`);
      return;
    }

    setError('');

    try {
      const nueva = await dispatch(crearCategoria(texto)).unwrap();
      setDescripcion('');
      dispatch(avisar('exito', `Creaste la categoría ${nueva.description}.`));
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <div className="contenedor">
      <div className="encabezado-pagina">
        <div>
          <h1>Categorías</h1>
          <p>Con estas categorías se clasifican los juegos del catálogo.</p>
        </div>
      </div>

      <Aviso tipo="error" alCerrar={() => setError('')}>
        {error}
      </Aviso>

      <div className="dos-columnas">
        <FormularioCategoria
          descripcion={descripcion}
          enviando={enviando}
          alCambiar={(texto) => {
            setDescripcion(texto);
            setError('');
          }}
          alCrear={crear}
        />

        <ListaCategorias categorias={categorias} cargando={cargando} />
      </div>
    </div>
  );
}

export default AdminCategorias;
