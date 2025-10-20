import React, { useState } from 'react';
import { series } from './data/data';
import { Serie } from './models/serie';
import './App.css';

function App() {
  const [serieSeleccionada, setSerieSeleccionada] = useState<Serie | null>(null);

  const calcularPromedioTemporadas = (): number => {
    const total = series.reduce((acc, serie) => acc + serie.seasons, 0);
    return total / series.length;
  };

  const handleSerieClick = (serie: Serie) => {
    setSerieSeleccionada(serie);
  };

  return (
    <div className="container mt-4">

      <div className="header-flex">
        <h1>Series de Televisión</h1>
        <img
          className="logo-netflix-inline"
          src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
          alt="Netflix Logo"
        />
      </div>

      <div className="row">
        {/* Columna de la tabla */}
        <div className="col-md-7">
          <table className="table table-striped table-hover">
            <thead className="thead-dark">
              <tr>
                <th scope="col">#</th>
                <th scope="col">Name</th>
                <th scope="col">Channel</th>
                <th scope="col">Seasons</th>
              </tr>
            </thead>
            <tbody>
              {series.map((serie: Serie) => (
                <tr 
                  key={serie.id} 
                  onClick={() => handleSerieClick(serie)}
                  style={{ cursor: 'pointer' }}
                >
                  <th scope="row">{serie.id}</th>
                  <td>{serie.name}</td>
                  <td>{serie.channel}</td>
                  <td>{serie.seasons}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-3">
            <p><strong>Seasons average: {calcularPromedioTemporadas().toFixed(2)}</strong></p>
          </div>
        </div>
        

        {/* Columna del detalle - Card de Bootstrap */}
        <div className="col-md-5">
          {serieSeleccionada && (
            <div className="card">
              <img 
                src={serieSeleccionada.image} 
                className="card-img-top" 
                alt={serieSeleccionada.name}
              />
              <div className="card-body">
                <h5 className="card-title">{serieSeleccionada.name}</h5>
                <p className="card-text">{serieSeleccionada.description}</p>
                <a 
                  href={serieSeleccionada.link} 
                  className="btn btn-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver más
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
