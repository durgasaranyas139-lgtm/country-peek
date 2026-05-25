import { useParams, useNavigate } from 'react-router-dom';
import useCountry from '../hooks/useCountry';
import '../styles/App.css';

function CountryPage() {
  // Get country code from URL
  const { code } = useParams();

  // Navigation for back button
  const navigate = useNavigate();

  // Fetch country data using custom hook
  const { country, loading, error } = useCountry(code);

  // Loading state
  if (loading) {
    return <p className="page-status">Loading...</p>;
  }

  // Error state
  if (error) {
    return (
      <p className="page-status page-status--error">
        {error}
      </p>
    );
  }

  // If no country found
  if (!country) return null;

  // Destructure country data
  const {
    name,
    flags,
    population,
    region,
    subregion,
    capital,
    languages,
    currencies,
    borders,
  } = country;

  // Convert languages object → array
  const languageList = languages
    ? Object.values(languages)
    : [];

  // Convert currencies object → array
  const currencyList = currencies
    ? Object.values(currencies).map((c) => c.name)
    : [];

  return (
    <div className="country-page">
      {/* Back Button */}
      <button
        className="back-btn"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <div className="country-page__layout">
        {/* Flag */}
        <img
          src={flags?.svg}
          alt={`${name?.common} flag`}
          className="country-page__flag"
        />

        <div className="country-page__info">
          {/* Country Name */}
          <h2 className="country-page__name">
            {name?.common}
          </h2>

          {/* Official Name */}
          <p className="country-page__official">
            {name?.official}
          </p>

          <div className="country-page__details">
            {/* Left Column */}
            <div>
              <p>
                <strong>Population:</strong>{' '}
                {population?.toLocaleString()}
              </p>

              <p>
                <strong>Region:</strong> {region}
              </p>

              <p>
                <strong>Subregion:</strong>{' '}
                {subregion}
              </p>

              <p>
                <strong>Capital:</strong>{' '}
                {capital?.[0] ?? 'N/A'}
              </p>
            </div>

            {/* Right Column */}
            <div>
              <p>
                <strong>Languages:</strong>{' '}
                {languageList.join(', ')}
              </p>

              <p>
                <strong>Currencies:</strong>{' '}
                {currencyList.join(', ')}
              </p>
            </div>
          </div>

          {/* Borders */}
          {borders && borders.length > 0 && (
            <div>
              <h4>Border Countries:</h4>

              {borders.map((border) => (
                <span
                  key={border}
                  className="border-badge"
                >
                  {border}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CountryPage;