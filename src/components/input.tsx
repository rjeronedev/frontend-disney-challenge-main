import React, { forwardRef } from "react";
import styled from "styled-components";

// STYLED COMPONENT
const StyledInput = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 180px;

  & > input {
    padding: 8px;
    border: 1px solid #ccc;
    border-radius: 4px;
    font-size: 14px;
    color: #222222;
    line-height: 24px;
    outline: none;
    transition: border-color 0.3s, box-shadow 0.3s;
    text-align: left;

    &:focus {
      border-color: #007bff;
      box-shadow: 0 0 4px rgba(0, 123, 255, 0.5);
    }

    &:disabled {
      background-color: #f5f5f5;
      cursor: not-allowed;
    }

    @media (max-width: 768px) {
      font-size: 14px;
      padding: 6px;
    }
  }

  & > label {
    font-size: 16px;
    font-weight: 700;
    line-height: 24px;
    color: #5b6873;
    text-align: left;
    display: flex;
    align-items: center;

    @media (max-width: 768px) {
      font-size: 14px;
    }
  }

  .required-asterisk {
    color: #ff6b6b;
    margin-left: 4px;
    font-size: 16px;

    @media (max-width: 768px) {
      font-size: 14px;
    }
  }

  .error-message {
    color: #ff6b6b;
    font-size: 14px;
    margin-top: 4px;
    text-align: left;
    width: 100%;

    @media (max-width: 768px) {
      font-size: 12px;
    }
  }
`;

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  name: string; // Required for react-hook-form integration
  required?: boolean;
  error?: string; // Error message for validation
}

/**
 * INPUT COMPONENT
 *
 * Description: A `react-hook-form`-compatible styled input component with support for labels, error handling, required fields, and responsive design.
 *
 * Props:
 * - label: The label text displayed above the input.
 * - name: The name attribute of the input (required for `react-hook-form` integration).
 * - required: Whether the field is required (displays a red asterisk if true).
 * - error: The error message to display if validation fails.
 * - props: Additional HTML input attributes (e.g., placeholder, disabled, etc.).
 *
 * @returns {JSX.Element} A styled input component with optional label and error handling.
 */
const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, name, required, error, ...props }, ref) => {
    return (
      <StyledInput>
        {label && (
          <label htmlFor={name}>
            {label}
            {required && <span className="required-asterisk">*</span>}
          </label>
        )}
        <input id={name} name={name} ref={ref} {...props} />
        {error && <span className="error-message">{error}</span>}
      </StyledInput>
    );
  }
);

export default Input;
