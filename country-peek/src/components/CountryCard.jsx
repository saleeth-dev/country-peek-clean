import { Link } from "react-router-dom";
import { useFavourites } from "../context/FavouritesContext";

function CountryCard({ country }) {
  const { favourites, dispatch } = useFavourites();

  const isSaved = favourites.some((item) => item.cca3 === country.cca3);

  const handleFavourite = (e) => {
    e.stopPropagation();

    if (isSaved) {
      dispatch({
        type: "REMOVE_FAVOURITE",
        payload: country.cca3,
      });
    } else {
      dispatch({
        type: "ADD_FAVOURITE",
        payload: country,
      });
    }
  };

  return (
    <Link to={`/country/${country.cca3}`} className="card">
      <img src={country.flags.png} alt={country.name.common} />

      <div className="card-body">
        <h3>{country.name.common}</h3>
        <p>Population: {country.population.toLocaleString()}</p>
        <p>Region: {country.region}</p>
        <p>Capital: {country.capital?.[0] ?? "N/A"}</p>

        <button
          className={`fav-btn ${isSaved ? "fav-btn--saved" : ""}`}
          onClick={handleFavourite}
        >
          {isSaved ? "♥ Saved" : "♡ Save"}
        </button>
      </div>
    </Link>
  );
}

export default CountryCard;