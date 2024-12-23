import { useState, useEffect } from "react";
import styled from "styled-components";
import axios from "axios";
import LoadingIndicator from "../components/loading-indicator";
import Button from "../components/button";
import { useParams } from "react-router";
import VStack from "../components/vstack";
import { CharacterProps } from "../definitions/character";

// STYLED COMPONENTS
const StyledCharacter = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 40px;
  width: 100%;
  transition: all 0.3s ease-in-out;

  @media only screen and (max-width: 720px) {
    flex-direction: column;
  }

  figure {
    width: 440px;

    @media only screen and (max-width: 960px) {
      width: 340px;
    }

    @media only screen and (max-width: 540px) {
      width: 100%;
    }

    img {
      border-radius: 16px;
      box-shadow: 0 2px 8px 0 rgba(5, 69, 83, 0.12), 0 4px 24px 0 rgba(5, 69, 83, 0.12);
      width: 100%;
      height: 528px;
      object-fit: cover;

      @media only screen and (max-width: 960px) {
        height: 428px;
      }

      @media only screen and (max-width: 540px) {
        height: auto;
      }
    }
  }

  article {
    flex: 1;
    text-align: left;

    h3 {
      margin-bottom: 32px;
      font-weight: 600;
    }

    h4 {
      margin-bottom: 8px;
      font-size: 18px;
      font-weight: 700;
      line-height: 24px;
    }

    ul {
      list-style: disc;
      padding-left: 24px;
      line-height: 24px;

      li {
        font-size: 15px;
        font-weight: 600;
        line-height: 24px;
      }
    }

    p {
      margin-bottom: 24px;
      font-size: 12px;
      font-weight: normal;
      line-height: 16px;
    }

    .error-message {
      color: red;
      font-weight: bold;
    }
  }
`;

/**
 * CHARACTER PAGE COMPONENT
 *
 * Description: Displays detailed information about a Disney character based on an ID retrieved from the route.
 *             It fetches data of a character from an API and handles loading and error states.
 *
 * @returns {JSX.Element} A detailed character information page.
 */
const Character = () => {
  const { id } = useParams(); // Retrieve the character ID from the route parameters
  const [characterDetails, setCharacterDetails] = useState<CharacterProps | null>(null); // State to hold character details
  const [loading, setLoading] = useState(true); // State to track loading status
  const [error, setError] = useState<string | null>(null); // State to track errors

  // Fetch character data from the API
  useEffect(() => {
    const fetchCharacterDetails = async () => {
      if (!id) {
        setError("Character ID is missing.");
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get(`https://api.disneyapi.dev/character/${id}`);
        const data = await response.data;

        // Handle cases where character data is not found
        if (!data || !data.data) {
          setError("Character not found.");
        } else {
          setCharacterDetails(data.data);
        }
      } catch (error) {
        // Handle network or API errors
        setError("Failed to fetch character data. Please try again later.");
      } finally {
        setLoading(false); // Stop loading indicator
      }
    };

    fetchCharacterDetails();
  }, [id]); // Re-run the effect if the ID changes

  // Handle loading and error states
  if (loading) {
    return <LoadingIndicator />;
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  // Set up featured content based on available character data
  const featuredFilms = characterDetails?.films?.length ? (
    <section>
      <h4>Featured Films:</h4>
      <ul>
        {characterDetails.films.map((film: string, index: number) => (
          <li key={index}>{film}</li>
        ))}
      </ul>
    </section>
  ) : (
    <h4>No featured films available.</h4>
  );

  const featuredShorts = characterDetails?.shortFilms?.length ? (
    <section>
      <h4>Featured Shorts:</h4>
      <ul>
        {characterDetails.shortFilms.map((short: string, index: number) => (
          <li key={index}>{short}</li>
        ))}
      </ul>
    </section>
  ) : (
    <h4>No featured shorts available.</h4>
  );

  const featuredTV = characterDetails?.tvShows?.length ? (
    <section>
      <h4>Featured TV Shows:</h4>
      <ul>
        {characterDetails.tvShows.map((tv: string, index: number) => (
          <li key={index}>{tv}</li>
        ))}
      </ul>
    </section>
  ) : (
    <h4>No featured TV shows available.</h4>
  );

  return (
    <StyledCharacter>
      <figure>
        <img
          src={characterDetails?.imageUrl}
          alt={characterDetails?.name || "Character image"}
        />
      </figure>

      <article>
        <h3>{characterDetails?.name || "Character not found"}</h3>
        <p>Last Updated: {new Date().toLocaleString()}</p>

        <VStack gap="48px">
          {featuredFilms}
          {featuredShorts}
          {featuredTV}
          <Button
            href={characterDetails?.sourceUrl}
            label="Explore More Character Details"
          />
        </VStack>
      </article>
    </StyledCharacter>
  );
};

export default Character;
