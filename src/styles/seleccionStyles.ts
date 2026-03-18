import { BoxProps, ChakraProps, ButtonProps } from '@chakra-ui/react';

export const seleccionContainerStyles: ChakraProps = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "100vh",
  bg: "gray.50", 
};

export const seleccionCardStyles: BoxProps = {
  px: { base: 8, md: 12 },
  py: { base: 10, md: 12 },
  maxWidth: { base: "90%", sm: "450px" },
  width: "100%",
  bg: "white",
  borderRadius: "4xl", 
  boxShadow: "0 20px 60px rgba(0, 0, 0, 0.04)",
};

export const seleccionTitleStyles: ChakraProps = {
  fontSize: "10px",
  fontWeight: "900",
  color: "blue.500",
  letterSpacing: "3px",
  textTransform: "uppercase",
  mb: 3,
};

export const seleccionHeadingStyles: ChakraProps = {
  fontSize: "2xl",
  fontWeight: "900",
  color: "gray.800",
  lineHeight: "shorter",
  mb: 6,
};

export const seleccionOptionStyles: BoxProps = {
  bg: "white",
  p: 5,
  borderRadius: "2xl",
  border: "2px solid",
  borderColor: "gray.50",
  cursor: "pointer",
  transition: "all 0.2s ease-in-out",
  _hover: {
    borderColor: "gray.200",
    transform: "translateY(-2px)",
    boxShadow: "lg",
  },
};

export const seleccionButtonStyles: ButtonProps = {
  bg: "black", 
  color: "white",
  width: "full",
  height: "65px",
  borderRadius: "2xl",
  fontWeight: "900",
  fontSize: "sm",
  letterSpacing: "1px",
  mt: 8,
  _hover: { bg: "gray.800", transform: "scale(1.02)" },
  _active: { transform: "scale(0.98)" },
  boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
};

export const seleccionBackButtonStyles: ButtonProps = {
  variant: "ghost",
  color: "gray.400",
  fontSize: "xs",
  fontWeight: "800",
  w: "full",
  mt: 4,
  _hover: { color: "gray.600", bg: "transparent" },
};