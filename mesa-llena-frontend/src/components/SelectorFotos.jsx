/* ==========================================================================
   SelectorFotos
   --------------------------------------------------------------------------
   Las fotos del formulario de productos: el campo para elegirlas, las fotos
   que el producto ya tenía (al editar) y la vista previa de las nuevas, con
   una cruz para sacar cada una.

   Qué archivos se aceptan lo decide la vista (alElegir y alQuitar). Este
   componente solo arma las vistas previas: createObjectURL le da al
   navegador una dirección temporal para mostrar un archivo que todavía está
   en la máquina del usuario, y la limpieza del useEffect la libera cuando
   cambian los archivos o se cierra la pantalla.
   ========================================================================== */

import { useEffect, useState } from 'react';
import { imagenBase64 } from '../formato';

function SelectorFotos({ archivos, imagenesActuales, esEdicion, error, alElegir, alQuitar }) {
  const [previsualizaciones, setPrevisualizaciones] = useState([]);

  useEffect(() => {
    const urls = archivos.map((archivo) => URL.createObjectURL(archivo));
    setPrevisualizaciones(urls);

    return () => urls.forEach((url) => URL.revokeObjectURL(url));
  }, [archivos]);

  return (
    <>
      <div className={`campo ${error ? 'campo-invalido' : ''}`}>
        <label htmlFor="imagenes">
          Fotos del producto {esEdicion && <span className="texto-gris">(opcional)</span>}
        </label>
        <input
          id="imagenes"
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          multiple
          onChange={alElegir}
        />
        {error ? (
          <p className="error-campo">{error}</p>
        ) : (
          <p className="ayuda">
            Podés elegir varias a la vez. Hasta 5 MB cada una.
            {esEdicion && ' Si subís fotos nuevas, reemplazan a todas las actuales.'}
          </p>
        )}
      </div>

      {/* Las fotos que ya tenía el producto */}
      {esEdicion && imagenesActuales.length > 0 && archivos.length === 0 && (
        <div className="campo">
          <label>Fotos actuales</label>
          <div className="galeria-chica">
            {imagenesActuales.map((imagen, indice) => (
              <div key={indice} className="galeria-item">
                <img src={imagenBase64(imagen)} alt="" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Las fotos nuevas que acaba de elegir */}
      {previsualizaciones.length > 0 && (
        <div className="campo">
          <label>{esEdicion ? 'Fotos nuevas (reemplazan a las actuales)' : 'Fotos elegidas'}</label>
          <div className="galeria-chica">
            {previsualizaciones.map((url, indice) => (
              <div key={url} className="galeria-item">
                <img src={url} alt="" />
                <button
                  type="button"
                  className="galeria-quitar"
                  onClick={() => alQuitar(indice)}
                  aria-label="Quitar esta foto"
                >
                  {'✕'}
                </button>
                {indice === 0 && <span className="galeria-principal">Principal</span>}
              </div>
            ))}
          </div>
          <p className="ayuda">La primera foto es la que se ve en el catálogo y en el carrito.</p>
        </div>
      )}
    </>
  );
}

export default SelectorFotos;
