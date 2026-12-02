/* ==========================================================================
   PortadaCatalogo
   --------------------------------------------------------------------------
   La portada de arriba del catálogo: el título, la bajada y la foto. No
   recibe props ni tiene estado: es solo presentación.
   ========================================================================== */

import Icono from './Icono';
import fotoPortada from '../assets/portada.jpg';

function PortadaCatalogo() {
  return (
    <section className="portada">
      <div className="portada-texto">
        <span className="portada-sello">Juegos de mesa</span>
        <h1>
          Que no quede nadie
          <br />
          afuera de la mesa
        </h1>
        <p>
          Estrategia, familiares, party games y clásicos de toda la vida. Elegí el tuyo y
          armá la próxima partida.
        </p>
        {/* Un ancla común: baja hasta los resultados sin JavaScript */}
        <a href="#resultados" className="boton boton-secundario boton-grande portada-boton">
          <Icono nombre="bolsa" />
          Explorá el catálogo
          <Icono nombre="flecha" />
        </a>
      </div>

      {/* La foto es decorativa: alt vacío para que el lector de pantalla la saltee */}
      <img className="portada-foto" src={fotoPortada} alt="" />
    </section>
  );
}

export default PortadaCatalogo;
