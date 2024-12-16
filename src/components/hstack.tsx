import React from 'react';
import styled from 'styled-components';

interface HStackProps {
  gap?: string;
  align?: 'flex-start' | 'center' | 'flex-end' | 'stretch' | 'baseline';
  justify?: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around' | 'space-evenly';
  wrap?: boolean;
  switchToColumnAt?: string;
  className?: string;
  children: React.ReactNode;
  maxWidth?: string;
  minWidth?: string;
  width?: string;
  offsetLeft?: string;
  offsetRight?: string;
  style?: React.CSSProperties;
}

// Styled container with responsive design and edge-case handling
const StyledHStack = styled.div.withConfig({
  shouldForwardProp: (prop) =>
    !['wrap', 'maxWidth', 'minWidth', 'offsetLeft', 'offsetRight', 'switchToColumnAt'].includes(prop),
})<HStackProps>`
  display: flex;
  flex-direction: row;
  gap: ${({ gap }) => gap || '16px'};
  align-items: ${({ align }) => align || 'flex-start'};
  justify-content: ${({ justify }) => justify || 'flex-start'};
  flex-wrap: ${({ wrap }) => (wrap ? 'wrap' : 'nowrap')};
  width: ${({ width }) => width || '100%'};
  max-width: ${({ maxWidth }) => maxWidth || 'none'};
  min-width: ${({ minWidth }) => minWidth || '0'};
  box-sizing: border-box;

  /* Handle offsetLeft for the first child */
  ${({ offsetLeft, gap }) =>
    offsetLeft &&
    `
      & > :first-child {
        margin-left: calc(${offsetLeft} + (${gap || '16px'} / 2));
      }
    `}

  /* Handle offsetRight for the last child */
  ${({ offsetRight, gap }) =>
    offsetRight &&
    `
      & > :last-child {
        margin-right: calc(${offsetRight} + (${gap || '16px'} / 2));
      }
    `}

  /* Media query to switch to column layout for responsiveness */
  ${({ switchToColumnAt }) =>
    switchToColumnAt &&
    `
      @media (max-width: ${switchToColumnAt}) {
        flex-direction: column;

        & > * {
          flex-basis: 100%; /* Ensure child elements take full width */
        }
      }
    `}
`;

/**
 * HSTACK COMPONENT
 *
 * Description: A flexible horizontal stack component designed for laying out child elements with customizable spacing, alignment, and responsiveness.
 * 
 * Props:
 * - gap: Defines the spacing between child elements (default: '16px').
 * - align: Aligns child elements along the cross-axis ('flex-start', 'center', 'flex-end', 'stretch', 'baseline').
 * - justify: Justifies child elements along the main axis ('flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly').
 * - wrap: Determines if child elements should wrap to the next line when space runs out (default: false).
 * - switchToColumnAt: Defines a breakpoint for switching the layout from horizontal to vertical (e.g., '768px').
 * - maxWidth: Sets the maximum width of the container.
 * - minWidth: Sets the minimum width of the container.
 * - width: Sets the width of the container (default: '100%').
 * - offsetLeft: Adds additional left margin to the first child element.
 * - offsetRight: Adds additional right margin to the last child element.
 * - style: Allows passing custom inline styles to the container.
 * - className: Custom CSS class for the container.
 * - children: The content to be rendered within the HStack.
 * 
 * @returns {JSX.Element} A flexible container with customizable layout and styling.
 */
const HStack = ({
  gap,
  align,
  justify,
  wrap = false,
  switchToColumnAt,
  className,
  maxWidth,
  minWidth,
  width,
  offsetLeft,
  offsetRight,
  style,
  children,
}: HStackProps) => {
  // Error handling for required children
  if (!children) {
    console.error('HStack requires children to render.');
    return null;
  }

  return (
    <StyledHStack
      gap={gap}
      align={align}
      justify={justify}
      wrap={wrap}
      switchToColumnAt={switchToColumnAt}
      className={className}
      maxWidth={maxWidth}
      minWidth={minWidth}
      width={width}
      offsetLeft={offsetLeft}
      offsetRight={offsetRight}
      style={style}
    >
      {React.Children.map(children, (child, index) => {
        // Error handling for invalid child elements
        if (!React.isValidElement(child)) {
          console.warn(`Invalid child element at index ${index} in HStack.`);
          return null;
        }
        return child;
      })}
    </StyledHStack>
  );
};

export default HStack;