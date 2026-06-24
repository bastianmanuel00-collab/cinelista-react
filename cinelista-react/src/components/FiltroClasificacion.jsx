import React from 'react';

export default function FiltroClasificacion({ filtroActivo, alCambiarFiltro }) {
  const opciones = ['Todas', 'TE', '+14', '+18'];

  return (
    <div className="filtro-clasificacion-container">
      {opciones.map((opcion) => (
        <button
          key={opcion}
          className={`btn-filtro ${filtroActivo === opcion ? 'activo' : ''}`}
          onClick={() => alCambiarFiltro(opcion)}
        >
          {opcion}
        </button>
      ))}
    </div>
  );
}

