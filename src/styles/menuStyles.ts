import { BoxProps, ChakraProps } from '@chakra-ui/react';
import { mesaStyles } from './mesaStyles';

export const menuHeaderStyles: ChakraProps = {
  bg: "white",
  px: { base: 3, md: 10 },
  h: { base: "80px", md: "100px" },
  alignItems: "center",
  justifyContent: "space-between",
  boxShadow: "0 2px 15px rgba(0,0,0,0.04)",
  position: "sticky",
  top: 0,
  zIndex: 10,
};

export const menuCategoryButtonStyles = {
  active: {
    variant: "unstyled",
    color: "black",
    fontWeight: "900",
    fontSize: { base: "10px", md: "sm" },
    letterSpacing: "wider",
    borderBottom: "3px solid black",
    px: { base: 1, md: 2 },
    mr: { base: 3, md: 8 },
    pb: 2,
  },
  inactive: {
    variant: "unstyled",
    color: "gray.300",
    fontWeight: "800",
    fontSize: { base: "10px", md: "sm" },
    letterSpacing: "wider",
    px: { base: 1, md: 2 },
    mr: { base: 3, md: 8 },
    pb: 2,
    _hover: { color: "gray.500" },
  },
};

export const productCardStyles: BoxProps = {
  bg: "white",
  p: { base: 3, md: 6 },
  borderRadius: "2xl",
  boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
  border: "1px solid",
  borderColor: "gray.50",
  transition: "all 0.3s ease",
};

export const menuPanelStyles: BoxProps = {
  w: "420px",
  bg: "white",
  borderLeft: "1px solid",
  borderColor: "gray.100",
  p: { base: 4, md: 8 },
};

export const menuBotonEnviarStyles = {
  bg: mesaStyles.colors.botonOscuro,
  color: "white",
  _hover: { opacity: 0.9 },
  size: "lg" as const,
  w: "full",
  height: { base: "50px", md: "60px" },
  borderRadius: "xl",
  fontWeight: "bold",
  fontSize: { base: "sm", md: "md" },
};

export const menuBotonFlotanteStyles = {
  position: "fixed" as const,
  bottom: { base: "20px", md: "30px" },
  right: { base: "20px", md: "30px" },
  bg: mesaStyles.colors.botonOscuro,
  color: "white",
  size: "lg" as const,
  borderRadius: "full",
  boxShadow: "dark-lg",
  h: { base: "60px", md: "75px" },
  px: { base: 4, md: 8 },
};

export const menuPedidoCountStyles = {
  bg: mesaStyles.colors.botonOscuro,
  color: "white",
  px: { base: 2, md: 3 },
  py: { base: 0.5, md: 1 },
  borderRadius: "full",
  fontSize: { base: "9px", md: "xs" },
};