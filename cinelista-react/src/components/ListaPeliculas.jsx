import React from 'react';
import PeliculaCard from './PeliculaCard';

export default function ListaPeliculas({ peliculas }) {
  return (
    <div className="lista-peliculas-container">
      {peliculas.map((pelicula) => (
        // Desarrollo seguro: Usar id único del dato, nunca el índice del array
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

