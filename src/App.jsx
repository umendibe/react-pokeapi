import { useEffect, useState } from "react";
import PokemonCard from "./components/PokemonCard.jsx";
import Header from "./components/Header.jsx";
import SearchBar from "./components/SearchBar.jsx";
import "./App.css";

const API_URL = "http://localhost/api/v2/pokemon?limit=10000";

function App() {
  const [pokemons, setPokemons] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [egunekoPokemon, setEgunekoPokemon] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function loadPokemons() {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();

        if (!cancelled) {
          setPokemons(data.results);
          let egunekoPokemon = data.results[Math.floor(Math.random() * data.results.length)];
          setEgunekoPokemon(egunekoPokemon);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadPokemons();

    return () => {
      cancelled = true;
    };
  }, []);

  const filteredPokemons = pokemons.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(search.toLowerCase().trim())
  );

  return (
    <div className="app">
      <Header pokemon={egunekoPokemon?.name || "Ez dago Pokémonik"} />

      <main className="main">
        <SearchBar search={search} onSearchChange={setSearch} />

        {loading && <p className="message">Kargatzen...</p>}

        {error && <p className="message error">Errorea: {error}</p>}

        {!loading && !error && filteredPokemons.length === 0 && (
          <p className="message">Ez da Pokémonik aurkitu.</p>
        )}

        {!loading && !error && (
          <section className="grid">
            {filteredPokemons.map((pokemon) => (
              <PokemonCard
                key={pokemon.name}
                name={pokemon.name}
                url={pokemon.url}
              />
            ))}
          </section>
        )}
      </main>

      <footer className="footer">
        <p>Datuak: PokéAPI</p>
      </footer>
    </div>
  );
}

export default App;