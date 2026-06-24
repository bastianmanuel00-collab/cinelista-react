import React from 'react';
import PropTypes from 'prop-types';

export default function PeliculaCard({ titulo, genero, duracion, clasificacion, sinopsis, horarios, funcionHoy }) {
  // Estilo según clasificación
  const obtenerColorClasificacion = (clasif) => {
    if (clasif === 'TE') return 'badge-green';
    if (clasif === '+14') return 'badge-orange';
    if (clasif === '+18') return 'badge-red';
    return 'badge-gray';
  };

  return (
    <div className={`pelicula-card ${funcionHoy ? 'destacado-hoy' : ''}`}>
      {funcionHoy && <span className="etiqueta-hoy">HOY</span>}
      <h3>{titulo}</h3>
      <p><strong>Género:</strong> {genero}</p>
      <p><strong>Duración:</strong> {duracion} min</p>
      <span className={`badge ${obtenerColorClasificacion(clasificacion)}`}>
        {clasificacion}
      </span>
      <p className="sinopsis">{sinopsis}</p>
      <div className="horarios">
        <strong>Horarios:</strong>
        {horarios.map((hora, index) => (
          <span key={index} className="hora-item">{hora}</span>
        ))}
      </div>
    </div>
  );
}

// Desarrollo seguro: validando obligacion de de Props y valores
PeliculaCard.propTypes = {
  titulo: PropTypes.string,
  genero: PropTypes.string,
  duracion: PropTypes.number,
  clasificacion: PropTypes.string,
  sinopsis: PropTypes.string,
  horarios: PropTypes.arrayOf(PropTypes.string),
  funcionHoy: PropTypes.bool,
};

PeliculaCard.defaultProps = {
  titulo: 'Título no disponible',
  genero: 'General',
  duracion: 0,
  clasificacion: 'TE',
  sinopsis: 'Sin sinopsis disponible.',
  horarios: [],
  funcionHoy: false,
}


import React from 'react';
import PeliculaCard from './PeliculaCard';

export default function ListaPeliculas({ peliculas }) {
  return (
    <div className="lista-peliculas-container">
      {peliculas.map((pelicula) => (
        // Desarrollo seguro: Usar id único del dato, nunca el índice del array por seguirad es mejor
        <PeliculaCard
          key={pelicula.id}
          titulo={pelicula.titulo}
          genero={pelicula.genero}
          duracion={pelicula.duracion}
          clasificacion={pelicula.clasificacion}
          sinopsis={pelicula.sinopsis}
          horarios={pelicula.horarios}
          funcionHoy={pelicula.funcionHoy}
        />
      ))}
    </div>
  );
}

