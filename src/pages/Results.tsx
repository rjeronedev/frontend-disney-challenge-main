import { useState, useEffect } from "react";
import styled from "styled-components";
import axios from "axios";
import LoadingIndicator from "../components/loading-indicator";
import { CharacterProps } from "../definitions/character";
import Card from "../components/card";
import { useParams } from "react-router";

// STYLED COMPONENTS
const StyledResults = styled.div`
  .search-result {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
  }

  .error-message {
    color: red;
    font-weight: bold;
  }
`;

/**
 * RESULTS COMPONENT
 *
 * Description: A component to display search results for Disney characters based on a query parameter. 
 *             It fetches data from an API and handles loading and error states.
 *
 * @returns {JSX.Element} A list of search results for Disney characters.
 */
const Results = () => {
  const { query } = useParams(); // Get the query parameter from the route
  const [characters, setCharacters] = useState<CharacterProps[]>([]); // State to store fetched characters
  const [loading, setLoading] = useState(false); // State to track loading status
  const [error, setError] = useState<string | null>(null); // State to track errors

  // Fetch search results based on the search query
  useEffect(() => {
    if (!query) return; // Exit early if no query is provided

    setLoading(true);
    setError(null); // Reset error state before fetching data

    const fetchSearchResults = async () => {
      setCharacters([]); // Reset characters before fetching new data
      try {
        const response = await axios.get(
          `https://api.disneyapi.dev/character?name=${query}`
        );
        const data = response.data;

        if (data.info.count === 0) {
          // Handle case where no results are found
          setError("No characters found matching that name.");
        } else {
          setCharacters(data.info.count === 1 ? [data.data] : data.data); // Store fetched characters
        }
      } catch (err) {
        // Handle network or API errors
        setError("Failed to fetch data. Please try again later.");
      } finally {
        setLoading(false); // Stop the loading indicator
      }
    };

    fetchSearchResults();
  }, [query]); // Re-run the effect whenever the query changes

  return (
    <StyledResults>
      <h3>Search Results - {query}</h3>
      {loading && <LoadingIndicator />} {/* Show loading indicator when fetching */}
      {error && <div className="error-message">{error}</div>} {/* Display error message */}

      <div className="search-result">
        {characters.length > 0 && (
          characters.map((character) => (
            <Card key={character._id} character={character} />
          ))
        )}
      </div>

      {/* Show a message if no results are found and there's no loading or error */}
      {characters.length === 0 && !loading && !error && (
        <p>No results found for "{query}". Try searching for something else.</p>
      )}
    </StyledResults>
  );
};

export default Results;
