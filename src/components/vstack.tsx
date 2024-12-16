import React from 'react';
import styled from 'styled-components';

interface VStackProps {
  gap?: string;
  align?: 'flex-start' | 'center' | 'flex-end' | 'stretch' | 'baseline';
  justify?: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around' | 'space-evenly';
  className?: string;
  children: React.ReactNode;
  maxWidth?: string;
  minWidth?: string;
  width?: string;
  style?: React.CSSProperties;
}

// Styled container with support for alignment, spacing, and responsiveness
const StyledVStack = styled.div.withConfig({
  shouldForwardProp: (prop) => !['maxWidth', 'minWidth'].includes(prop),
})<VStackProps>`
  display: flex;
  flex-direction: column;
  gap: ${({ gap }) => gap || '16px'};
  align-items: ${({ align }) => align || 'flex-start'};
  justify-content: ${({ justify }) => justify || 'flex-start'};
  width: ${({ width }) => width || '100%'};
  max-width: ${({ maxWidth }) => maxWidth || 'none'};
  min-width: ${({ minWidth }) => minWidth || '0'};
  box-sizing: border-box;
`;

/**
 * VSTACK COMPONENT
 *
 * Description: A vertical stack component designed for arranging child elements in a column with customizable spacing, alignment, and styling.
 * 
 * Props:
 * - gap: Defines the vertical spacing between child elements (default: '16px').
 * - align: Aligns child elements along the cross-axis ('flex-start', 'center', 'flex-end', 'stretch', 'baseline').
 * - justify: Justifies child elements along the main axis ('flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly').
 * - maxWidth: Sets the maximum width of the container (default: 'none').
 * - minWidth: Sets the minimum width of the container (default: '0').
 * - width: Sets the width of the container (default: '100%').
 * - style: Allows passing custom inline styles to the container.
 * - className: Custom CSS class for the container.
 * - children: The content to be rendered within the VStack.
 * 
 * @returns {JSX.Element} A flexible container for vertical stacking with customizable layout and styling.
 */
const VStack = ({
  gap,
  align,
  justify,
  className,
  maxWidth,
  minWidth,
  width,
  style,
  children,
}: VStackProps) => {
  // Error handling for required children
  if (!children) {
    console.error('VStack requires children to render.');
    return null;
  }

  return (
    <StyledVStack
      gap={gap}
      align={align}
      justify={justify}
      className={className}
      maxWidth={maxWidth}
      minWidth={minWidth}
      width={width}
      style={style}
    >
      {React.Children.map(children, (child, index) => {
        // Error handling for invalid child elements
        if (!React.isValidElement(child)) {
          console.warn(`Invalid child element at index ${index} in VStack.`);
          return null;
        }
        return child;
      })}
    </StyledVStack>
  );
};

export default VStack;
