import styled from "styled-components";
import Button from "../../components/button";
import VStack from "../../components/vstack";
import themeParks from "../../constants/themeParks";
import { calculateAge } from "../../utils/date";
import { UserProps } from "../../definitions/user";

export interface ProfileViewProps {
  profile: UserProps;
  onEdit: () => void;
}

// STYLED COMPONENTS
const StyledProfileView = styled.div`
  .title {
    font-size: 40px;
    line-height: 48px;
    font-weight: 600;
    color: #222222;
    text-align: left;
  }

  .sub-title {
    font-size: 12px;
    line-height: 16px;
    font-weight: 400;
    color: #222222;
    text-align: left;
  }

  .detail {
    font-size: 18px;
    line-height: 24px;
    font-weight: 700;
    color: #222222;
    text-align: left;
  }
`;

/**
 * PROFILE VIEW COMPONENT
 *
 * Description: A read-only component for displaying user profile details.
 *
 * Props:
 * - profile: The current user profile data to display.
 * - onEdit: A callback function triggered when the user clicks the "Edit Profile" button.
 *
 * @returns {JSX.Element} A view-only representation of the user profile.
 */
const ProfileView = ({ profile, onEdit }: ProfileViewProps) => {
  return (
    <StyledProfileView>
      <VStack gap="32px">
        <VStack gap="8px">
          <h1 className="title">{`${profile.firstName} ${profile.lastName}`}</h1>
          <p className="sub-title">Last Updated: {profile.lastUpdated}</p>
        </VStack>
        <VStack>
          <p className="detail">
            <strong>Birth Date:</strong> {calculateAge(profile.birthday)}
          </p>
          <p className="detail">
            <strong>Location:</strong> {`${profile.city}, ${profile.state}`}
          </p>
          <p className="detail">
            <strong>Favorite Character:</strong> {profile.favoriteCharacter}
          </p>
          <p className="detail">
            <strong>Favorite Ride:</strong> {profile.favoriteRide}
          </p>
          <p className="detail">
            <strong>Favorite Movie:</strong> {profile.favoriteMovie}
          </p>
          <p className="detail">
            <strong>Favorite Disney Theme Park:</strong>{" "}
            {
              themeParks.find(
                (el) => el.value === profile.favoriteThemePark
              )?.label
            }
          </p>
        </VStack>
        <Button onClick={onEdit} label="Edit Profile" />
      </VStack>
    </StyledProfileView>
  );
};

export default ProfileView;
