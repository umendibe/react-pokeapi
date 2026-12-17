function getIdFromUrl(url) {
  const parts = url.split("/").filter(Boolean);
  return parts[parts.length - 1];
}

function PokemonCard({ name, url }) {
  const id = getIdFromUrl(url);
  const image = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
  const number = `#${id.padStart(3, "0")}`;

  return (
    <article className="card">
      <span className="card-number">{number}</span>
      <img className="card-image" src={image} alt={name} loading="lazy" />
      <h2 className="card-name">{name}</h2>
    </article>
  );
}

export default PokemonCard;
