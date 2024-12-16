import { useState } from "react";
import Cookies from "js-cookie";
import ProfileView from "./ProfileView";
import ProfileEditor from "./ProfileEditor";
import { UserProps } from "../../definitions/user";

const defaultProfile: UserProps = {
  firstName: "John",
  lastName: "Doe",
  birthday: "1998-01-01",
  city: "San Francisco",
  state: "CA",
  favoriteCharacter: "Elsa",
  favoriteRide: "Space Mountain",
  favoriteMovie: "Moana",
  favoriteThemePark: "Walt Disney World",
  lastUpdated: "May 20th, 2024",
};

/**
 * PROFILE COMPONENT
 *
 * Description: A user profile management component that toggles between view and edit modes.
 *
 * Features:
 * - Allows users to view and edit their profile.
 * - Stores profile data in cookies for persistence.
 *
 * @returns {JSX.Element} The Profile component for viewing and editing user profiles.
 */
const Profile = () => {
  const storedProfile = Cookies.get("profile");
  const initialProfile = storedProfile ? JSON.parse(storedProfile) : defaultProfile;
  const [profile, setProfile] = useState<UserProps>(initialProfile);
  const [isEditMode, setIsEditMode] = useState(false);

  const handleSave = (updatedProfile: UserProps) => {
    Cookies.set("profile", JSON.stringify(updatedProfile), { expires: 7 }); // Expires in 7 days
    setProfile(updatedProfile);
    setIsEditMode(false);
  };

  const handleEditClick = () => {
    setIsEditMode(true);
  };

  const handleCancel = () => {
    setIsEditMode(false);
  };

  return isEditMode ? (
    <ProfileEditor profile={profile} onCancel={handleCancel} onSave={handleSave} />
  ) : (
    <ProfileView profile={profile} onEdit={handleEditClick} />
  );
};

export default Profile;
