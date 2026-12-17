function Header({ pokemon }) {

  return (
    <header className="header">
      <h1>Pokédex</h1>
      <p>React + Vite + PokéAPI</p>
      <p>Eguneko Pokemona: <strong>{pokemon}</strong></p>
    </header>
  )
}

export default Header;