import './HeroBanner.css';

export default function HeroBanner({ movie }) {
  return (
    <section
      className="hero"
      style={{
        backgroundImage: `url(${movie.image})`,
      }}
    >
      <div className="hero-overlay" />
      <div className="hero-content">
        <h1 className="hero-title">{movie.movieName}</h1>
        <p className="hero-desc">{movie.description}</p>
      </div>
    </section>
  );
}
