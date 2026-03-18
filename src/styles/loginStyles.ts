import { BoxProps, ChakraProps } from '@chakra-ui/react';

export const loginPageContainerStyles: ChakraProps = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "100vh",
  bg: "white", 
};

export const loginCardStyles: BoxProps = {
  px: { base: 6, md: 12 },
  py: { base: 8, md: 10 },
  maxWidth: { base: "95%", sm: "300px", md: "380px" },
  width: { base: "95%", sm: "300px", md: "380px" }, 
  bg: "white",
  borderRadius: "3xl",
  boxShadow: "0 10px 40px rgba(0, 0, 0, 0.06)",
  textAlign: "center",
};

export const loginTextStyles = {
  welcome: {
    fontSize: "xs",
    fontWeight: "bold",
    color: "gray.400",
    letterSpacing: "2px",
    textTransform: "uppercase" as const,
    mb: 1,
  },
  brand: {
    fontSize: "3xl",
    fontWeight: "400",
    color: "#1a2a3a",
    mb: 6,
    style: { fontFamily: "'Playfair Display', serif" }
  },
  label: {
    fontSize: "xs",
    fontWeight: "bold",
    color: "gray.500",
    textAlign: "left" as const,
    mb: 2,
    letterSpacing: "0.5px",
  }
};

export const loginInputStyles = {
  variant: "filled",
  bg: "#f4f7f9",
  _focus: {
    bg: "white",
    borderColor: "gray.300",
  },
  borderRadius: "xl",
  height: "50px",
  fontSize: "sm",
};

export const loginButtonStyles = {
  bg: "#1a2634",
  color: "white",
  width: "180px",      
  height: "50px",
  borderRadius: "full",
  fontWeight: "500",
  mt: 4,
  _hover: { bg: "#2d3748" },
  _active: { bg: "#1a2634" },
  boxShadow: "0 4px 15px rgba(26, 38, 52, 0.3)",
};