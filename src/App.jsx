import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import Listmovie from './components/Listmovie';
import { movies } from './data';
//import HeroBanner from './components/HeroBanner';

function App() {
  const [selectedMovie, setSelectedMovie] = useState(movies[0]);
  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        <div className="container">
          <section className="explore-header">
            <h1 className="explore-title">Explore</h1>
            <p className="explore-sub">What are you gonna watch today?</p>
          </section>

          <HeroBanner movie={selectedMovie} />
          <Listmovie
            movies={movies}
            onSelectMovie={setSelectedMovie}
          />
        </div>
      </main>
    </div>
  );
}

export default App;

