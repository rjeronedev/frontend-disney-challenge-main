import React, { forwardRef } from "react";
import styled from "styled-components";

// STYLED COMPONENT
const StyledSelect = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 16px;
  width: 100%; /* Ensure responsiveness */

  & > label {
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
    color: #5b6873;
    text-align: left;
  }

  & > select {
    padding: 8px 36px 8px 8px; /* Add right padding to prevent overlap with arrow */
    border: 1px solid #d1d5db;
    border-radius: 4px;
    font-size: 14px;
    line-height: 24px;
    background-color: #ffffff;
    color: #000;
    outline: none;
    appearance: none; /* Hide the default arrow */
    background-image: url('/src/assets/arrow.svg');
    background-repeat: no-repeat;
    background-position: right 12px center;
    cursor: pointer;

    &:focus {
      border-color: #007bff;
      box-shadow: 0 0 4px rgba(0, 123, 255, 0.5);
    }

    &:disabled {
      background-color: #f5f5f5;
      color: #9e9e9e;
      cursor: not-allowed;
    }
  }

  .error-message {
    color: #ff6b6b;
    font-size: 12px;
    margin-top: 4px;
    text-align: left;
  }
`;

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  name: string; // Required for react-hook-form integration
  options: { value: string; label: string }[];
  required?: boolean;
  error?: string; // Error message for validation
}

/**
 * SELECT COMPONENT
 *
 * Description: A `react-hook-form`-compatible styled select component with label, error handling, required fields, and responsive design.
 *
 * Props:
 * - label: The label text displayed above the select dropdown.
 * - name: The name attribute of the select (required for `react-hook-form` integration).
 * - options: An array of options for the dropdown in the format `{ value: string; label: string }`.
 * - required: Whether the field is required (adds visual cues if true).
 * - error: The error message to display if validation fails.
 * - props: Additional HTML select attributes (e.g., disabled, placeholder, etc.).
 *
 * @returns {JSX.Element} A styled select component with optional label and error handling.
 */
const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, name, options, required, error, ...props }, ref) => {
    return (
      <StyledSelect>
        {label && (
          <label htmlFor={name}>
            {label}
            {required && <span style={{ color: "#ff6b6b", marginLeft: "4px" }}>*</span>}
          </label>
        )}
        <select id={name} name={name} ref={ref} {...props}>
          <option value="" disabled>
            Select an option
          </option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {error && <span className="error-message">{error}</span>}
      </StyledSelect>
    );
  }
);

export default Select;
