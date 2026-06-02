import './Listmovie.css';

function Listmovie({ movies, onSelectMovie }) {
  return (
    <section className="movie-section">
      <div className="movie-section-header">
        <h2>New Release</h2>
      </div>

      <div className="movie-list">
        {movies.map((movie) => (
          <button
            key={movie.id}
            type="button"
            className="movie-card"
            onClick={() => onSelectMovie(movie)}
          >
            <div className="movie-card-thumb">
              <img
                src={movie.image}
                alt={movie.movieName || movie.title}
              />
            </div>

            <div className="movie-card-info">
              <span className="movie-card-episode">Episode {movie.episode}</span>
              <h4 className="movie-card-title">{movie.movieName || movie.title}</h4>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

export default Listmovie;