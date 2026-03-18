"use client";
import { Box, Drawer, DrawerBody, DrawerOverlay, DrawerContent, IconButton, VStack, Text, useDisclosure, Divider, Spacer, HStack } from "@chakra-ui/react";
import { HamburgerIcon } from "@chakra-ui/icons";
import { FiAirplay } from "react-icons/fi";
import { MdTableBar } from "react-icons/md";
import { IoArrowBack } from "react-icons/io5";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";
import { mesaStyles } from "@/styles/mesaStyles";
import { getMensaje } from "@/utils/getMensaje";
import { ValidationErrorCodes } from "@/constants/validationCodes";
import Cookies from 'js-cookie';

export default function Sidebar() {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const router = useRouter();
  const pathname = usePathname();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    try {
      const rolGuardado = localStorage.getItem('user_rol') || '';
      const token = Cookies.get('auth_token');
      setIsAdmin(token ? rolGuardado.toLowerCase().includes("admin") : false);
    } catch (error) {
      setIsAdmin(false);
    }
  }, [pathname]);

  useEffect(() => {
    if (pathname === '/login') return;
    const historial = JSON.parse(sessionStorage.getItem('nav_historial') || '[]');
    if (historial[historial.length - 1] !== pathname) {
      historial.push(pathname);
      sessionStorage.setItem('nav_historial', JSON.stringify(historial));
    }
  }, [pathname]);

  const handleNavegar = (ruta: string) => {
    onClose();
    setTimeout(() => router.push(ruta), 200);
  };

  const handleVolver = () => {
    const historial = JSON.parse(sessionStorage.getItem('nav_historial') || '[]');
    historial.pop();
    const anterior = historial[historial.length - 1];
    sessionStorage.setItem('nav_historial', JSON.stringify(historial));

    if (anterior && anterior !== pathname) {
      onClose();
      setTimeout(() => router.push(anterior), 200);
    } else {
      onClose();
    }
  };

  return (
    <>
      <IconButton
        aria-label={getMensaje(ValidationErrorCodes.SIDEBAR_MENU)}
        icon={<HamburgerIcon />} onClick={onOpen}
        variant="ghost" position="fixed" left={6} top="20px" zIndex={20}
        color={mesaStyles.colors.botonOscuro}
        _hover={{ transform: "scale(1.1)", bg: "blackAlpha.50" }}
      />

      <Drawer isOpen={isOpen} placement="left" onClose={onClose}>
        <DrawerOverlay backdropFilter="blur(8px) brightness(0.95)" />
        <DrawerContent
          bg="#343A40"
          maxW="300px"
          color="white"
          borderRight="1px solid"
          borderColor="whiteAlpha.200"
        >
          <DrawerBody p={0} display="flex" flexDirection="column">

            <Box
              px={6} pt={12} pb={6}
              display="flex" flexDirection="column"
              alignItems="center" justifyContent="center"
              cursor="pointer"
              onClick={() => handleNavegar("/mesas")}
            >
              <Image
                src="/BIT_LOGOGRISEADO.png"
                alt={getMensaje(ValidationErrorCodes.LOGO_ALT)}
                width={200} height={100}
                style={{ objectFit: 'contain' }}
              />
          
              <Text mt={4} fontSize="9px" fontWeight="900" color="whiteAlpha.500" letterSpacing="3px" textAlign="center">
                {getMensaje(ValidationErrorCodes.SISTEMA_ADMINISTRATIVO)}
              </Text>
            </Box>

            <Divider borderColor="whiteAlpha.100" mx={6} w="auto" />

            <VStack spacing={3} align="stretch" mt={6} px={6}>
              {isAdmin && (
                <HStack
                  onClick={() => handleNavegar("/admin")}
                  px={5} py={4} borderRadius="2xl" cursor="pointer"
                  transition="all 0.3s"
                  bg={pathname === "/admin" ? "#00B894" : "whiteAlpha.100"}
                  color="white"
                  boxShadow={pathname === "/admin" ? "0 4px 15px rgba(0,184,148,0.3)" : "none"}
                  _hover={{ bg: pathname === "/admin" ? "#00B894" : "whiteAlpha.200" }}
                >
                  <FiAirplay size={18} />
                  <Text fontSize="sm" fontWeight="600">{getMensaje(ValidationErrorCodes.PANEL_CONTROL)}</Text>
                </HStack>
              )}

              <HStack
                onClick={() => handleNavegar("/mesas")}
                px={5} py={4} borderRadius="2xl" cursor="pointer"
                transition="all 0.3s"
                bg={pathname === "/mesas" ? "#0984e3" : "whiteAlpha.100"}
                color="white"
                boxShadow={pathname === "/mesas" ? "0 4px 15px rgba(9,132,227,0.3)" : "none"}
                _hover={{ bg: pathname === "/mesas" ? "#0984e3" : "whiteAlpha.200" }}
              >
                <MdTableBar size={18} />
                <Text fontSize="sm" fontWeight="600">Mesas</Text>
              </HStack>
            </VStack>

            <Spacer />

            <Box px={8} pb={12}>
              <Divider borderColor="whiteAlpha.300" mb={6} />
              <HStack
                onClick={handleVolver}
                px={4} py={3} color="whiteAlpha.700" cursor="pointer"
                _hover={{ color: "blue.300", bg: "whiteAlpha.100" }}
                borderRadius="xl"
              >
                <IoArrowBack size={16} />
                <Text fontSize="xs" fontWeight="700" letterSpacing="1px">
                  Volver
                </Text>
              </HStack>
            </Box>

          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </>
  );
}