import { Link } from "react-router-dom";
import { useFavourites } from "../context/FavouritesContext";

function CountryCard({ country }) {
  const { favourites, dispatch } = useFavourites();

  const {
    cca3,
    name,
    flags,
    population,
    region,
    capital,
  } = country;

  const isSaved = favourites.some(
    (fav) => fav.cca3 === cca3
  );

  function handleFavourite(e) {
    e.preventDefault();
    e.stopPropagation();

    if (isSaved) {
      dispatch({
        type: "REMOVE_FAVOURITE",
        payload: cca3,
      });
    } else {
      dispatch({
        type: "ADD_FAVOURITE",
        payload: country,
      });
    }
  }

  return (
    <Link to={`/country/${cca3}`} className="card">
      <img
        src={flags?.svg}
        alt={`Flag of ${name?.common}`}
        className="card__flag"
      />

      <div className="card__body">
        <h3 className="card__name">
          {name?.common}
        </h3>

        <p>
          <strong>Population:</strong>{" "}
          {population?.toLocaleString()}
        </p>

        <p>
          <strong>Region:</strong> {region}
        </p>

        <p>
          <strong>Capital:</strong>{" "}
          {capital?.[0] ?? "N/A"}
        </p>

        <button
          className={`fav-btn ${
            isSaved ? "fav-btn--saved" : ""
          }`}
          onClick={handleFavourite}
        >
          {isSaved ? "♥ Saved" : "♡ Save"}
        </button>
      </div>
    </Link>
  );
}

export default CountryCard;