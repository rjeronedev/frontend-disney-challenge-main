import { useForm, Controller } from "react-hook-form";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import styled from "styled-components";
import Button from "../../components/button";
import Input from "../../components/input";
import Select from "../../components/select";
import states from "../../constants/states";
import VStack from "../../components/vstack";
import HStack from "../../components/hstack";
import themeParks from "../../constants/themeParks";
import { formatDate } from "../../utils/date";
import { UserProps } from "../../definitions/user";

export interface ProfileEditorProps {
  profile: UserProps;
  onCancel: () => void;
  onSave: (updatedProfile: UserProps) => void;
}

// STYLED COMPONENTS
const StyledProfileEditor = styled.div`
  width: 100%;
`;

/**
 * PROFILE EDITOR COMPONENT
 *
 * Description: A form-based component for editing user profile data.
 *
 * Props:
 * - profile: The current profile data to populate the form fields.
 * - onCancel: A callback function triggered when the user cancels the edit mode.
 * - onSave: A callback function triggered when the user saves the profile data.
 * 
 * @returns {JSX.Element} A user profile editing form.
 */
const validationSchema = Yup.object().shape({
  firstName: Yup.string().required("First Name is required"),
  lastName: Yup.string().required("Last Name is required"),
  birthday: Yup.string().required("Birth Date is required")
});

const ProfileEditor = ({
  profile,
  onCancel,
  onSave,
}: ProfileEditorProps) => {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<UserProps>({
    defaultValues: profile,
    resolver: yupResolver(validationSchema),
  });
  
  const onSubmit = async (data: UserProps) => {
    // simulate processing time
    const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
    await sleep(400);

    const updatedProfile = { ...data, lastUpdated: formatDate(new Date()) };
    onSave(updatedProfile);
  };

  return (
    <StyledProfileEditor>
      <form onSubmit={handleSubmit(onSubmit)}>
        <VStack maxWidth="675px">
          <HStack switchToColumnAt="540px">
            <Controller
              name="firstName"
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  label="First Name"
                  required
                  error={errors.firstName?.message as string}
                />
              )}
            />
            <Controller
              name="lastName"
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  label="Last Name"
                  required
                  error={errors.lastName?.message as string}
                />
              )}
            />
          </HStack>
          <HStack switchToColumnAt="540px" offsetRight="50%">
            <Controller
              name="birthday"
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  label="Birth Date"
                  type="date"
                  required
                  error={errors.birthday?.message as string}
                />
              )}
            />
          </HStack>
          <HStack switchToColumnAt="540px">
            <Controller
              name="city"
              control={control}
              render={({ field }) => <Input {...field} label="City" />}
            />
            <Controller
              name="state"
              control={control}
              render={({ field }) => (
                <Select
                  {...field}
                  label="State"
                  options={states}
                />
              )}
            />
          </HStack>
          <Controller
            name="favoriteCharacter"
            control={control}
            render={({ field }) => (
              <Input {...field} label="Favorite Character" />
            )}
          />
          <Controller
            name="favoriteRide"
            control={control}
            render={({ field }) => <Input {...field} label="Favorite Ride" />}
          />
          <Controller
            name="favoriteMovie"
            control={control}
            render={({ field }) => <Input {...field} label="Favorite Movie" />}
          />
          <Controller
            name="favoriteThemePark"
            control={control}
            render={({ field }) => (
              <Select
                {...field}
                label="Favorite Disney Theme Park"
                required
                options={themeParks}
              />
            )}
          />
          <HStack style={{ marginTop: "16px" }} switchToColumnAt="368px">
            <Button
              type="submit"
              label={isSubmitting ? "Saving..." : "Update Profile"}
            />
            <Button variant="secondary" onClick={onCancel} label="Cancel" />
          </HStack>
        </VStack>
      </form>
    </StyledProfileEditor>
  );
};

export default ProfileEditor;
