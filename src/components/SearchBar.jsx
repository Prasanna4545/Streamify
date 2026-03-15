import { useMemo, useState } from "react";

const MAX_SEARCH_LENGTH = 80;
const ALLOWED_SEARCH_PATTERN = /^[a-zA-Z0-9\s'":,.\-!?&()]*$/;

const SearchBar = ({ value, onChange, movieTitles = [] }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [validationError, setValidationError] = useState("");

  const normalizedValue = value.trim().toLowerCase();
  const suggestions = useMemo(() => {
    if (normalizedValue.length < 1 || validationError) {
      return [];
    }

    return movieTitles
      .filter((title) => title.toLowerCase().includes(normalizedValue))
      .slice(0, 8);
  }, [movieTitles, normalizedValue, validationError]);

  const handleChange = (event) => {
    const nextValue = event.target.value;

    if (nextValue.length > MAX_SEARCH_LENGTH) {
      setValidationError(`Search can be up to ${MAX_SEARCH_LENGTH} characters.`);
      return;
    }

    if (!ALLOWED_SEARCH_PATTERN.test(nextValue)) {
      setValidationError("Use letters, numbers, spaces, and basic punctuation only.");
      return;
    }

    setValidationError("");
    onChange(nextValue);
  };

  const handleSuggestionClick = (suggestion) => {
    onChange(suggestion);
    setValidationError("");
    setIsDropdownOpen(false);
  };

  const showSuggestions =
    isDropdownOpen && suggestions.length > 0 && normalizedValue.length >= 1;

  return (
    <div className="search-bar">
      <label htmlFor="search-title">Search by title</label>
      <div className="search-input-wrapper">
        <input
          id="search-title"
          type="text"
          placeholder="Type movie title..."
          value={value}
          onChange={handleChange}
          onFocus={() => setIsDropdownOpen(true)}
          onBlur={() => setTimeout(() => setIsDropdownOpen(false), 120)}
          aria-invalid={Boolean(validationError)}
          aria-describedby={validationError ? "search-title-error" : undefined}
        />
        {value && (
          <button
            type="button"
            className="clear-search"
            onClick={() => onChange("")}
            aria-label="Clear search"
          >
            Clear
          </button>
        )}

        {showSuggestions && (
          <ul className="search-suggestions" role="listbox">
            {suggestions.map((suggestion) => (
              <li key={suggestion}>
                <button
                  type="button"
                  onMouseDown={() => handleSuggestionClick(suggestion)}
                >
                  {suggestion}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {validationError && (
        <p id="search-title-error" className="search-error">
          {validationError}
        </p>
      )}
    </div>
  );
};

export default SearchBar;
