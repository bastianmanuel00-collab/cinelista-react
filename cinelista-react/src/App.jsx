import React, { useState } from 'react';
import { peliculas } from './data/peliculas';
import ListaPeliculas from './components/ListaPeliculas';
import FiltroClasificacion from './components/FiltroClasificacion';

export default function App() {
  const [filtro, setFiltro] = useState('Todas');
  const [busqueda, setBusqueda] = useState('');

  // Desarrollo seguro: Normalización y saneamiento del input de usuario
  const manejarBusqueda = (e) => {
    const valorSaneado = e.target.value.slice(0, 40); // Limita el largo a 40 caracteres
    setBusqueda(valorSaneado);
  };

  // Filtrado lógico combinado de datos
  const peliculasFiltradas = peliculas.filter((p) => {
    const cumpleFiltro = filtro === 'Todas' || p.clasificacion === filtro;
    const cumpleBusqueda = p.titulo.toLowerCase().includes(busqueda.toLowerCase().trim());
    return cumpleFiltro && cumpleBusqueda;
  });

  // Contador de funciones para el día de hoy
  const totalHoy = peliculasFiltradas.filter((p) => p.funcionHoy).length;

  return (
    <div className="app-cine-container">
      <header>
        <h1>CineLista — Cartelera Digital</h1>
        <div className="contador-hoy">
          Películas con funciones hoy: <strong>{totalHoy}</strong>
        </div>
      </header>

      <section className="controles-busqueda">
        {/* Input Controlado Seguro */}
        <input
          type="text"
          placeholder="Buscar película por título..."
          value={busqueda}
          onChange={manejarBusqueda}
          className="input-busqueda"
        />
        
        <FiltroClasificacion filtroActivo={filtro} alCambiarFiltro={setFiltro} />
      </section>

      <main>
        {/* Renderizado Condicional de Resultados vacíos */}
        {peliculasFiltradas.length === 0 ? (
          <p className="mensaje-vacio">No hay películas que coincidan con los criterios de búsqueda.</p>
        ) : (
          <ListaPeliculas peliculas={peliculasFiltradas} />
        )}
      </main>
    </div>
  );
}