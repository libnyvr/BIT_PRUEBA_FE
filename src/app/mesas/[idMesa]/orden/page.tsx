'use client';

import {
  Box, Flex, Text, Heading, VStack, HStack,
  Input, InputGroup, InputLeftElement, Button,
  Divider, Center, useDisclosure,
  Drawer, DrawerBody, DrawerHeader, DrawerOverlay, DrawerContent, DrawerCloseButton,
  useBreakpointValue, Icon
} from '@chakra-ui/react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import { useEffect, useState } from 'react';
import { FiShoppingCart, FiSearch } from 'react-icons/fi';
import { getMensaje } from '@/utils/getMensaje';
import { ValidationErrorCodes } from '@/constants/validationCodes';
import { mesaStyles } from '@/styles/mesaStyles';
import {
  menuCategoryButtonStyles,
  menuPanelStyles,
  menuBotonEnviarStyles,
  menuPedidoCountStyles,
} from '@/styles/menuStyles';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import MenuHeader from '@/components/header/menuHeader';
import SessionMonitor from '@/components/auth/SessionMonitor';

const categories = ["General", "Combos"];

const OrderContent = () => (
  <Box h="full" display="flex" flexDirection="column">
    <Flex justify="space-between" align="center" mb={{ base: 6, md: 10 }}>
      <Heading size={{ base: "sm", md: "md" }} fontWeight="900" color="gray.800">
        {getMensaje(ValidationErrorCodes.PEDIDO_ACTUAL)}
      </Heading>
      <HStack bg="black" color="white" px={{ base: 3, md: 4 }} py={1} borderRadius="full" spacing={1.5}>
        <Icon as={FiShoppingCart} boxSize={{ base: 3, md: 4 }} />
        <Text fontSize="9px" fontWeight="900">0 {getMensaje(ValidationErrorCodes.PLATOS)}</Text>
      </HStack>
    </Flex>
    <VStack flex="1" spacing={4} align="stretch" justify="center">
      <Text color="gray.400" textAlign="center" fontStyle="italic" fontSize={{ base: "sm", md: "md" }}>
        {getMensaje(ValidationErrorCodes.AGREGAR_PLATILLO)}
      </Text>
    </VStack>
    <Box pt={{ base: 6, md: 8 }}>
      <Divider mb={4} />
      <Button 
        bg="black" 
        color="white" 
        size="lg" 
        w="full" 
        height={{ base: "50px", md: "80px" }} 
        borderRadius="2xl" 
        fontWeight="900"
        fontSize={{ base: "sm", md: "md" }}
      >
        {getMensaje(ValidationErrorCodes.ENVIAR_COCINA)} {'>'}
      </Button>
    </Box>
  </Box>
);

function OrdenContent() {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const isMobile = useBreakpointValue({ base: true, md: true, lg: false });
  const router = useRouter();
  const [activeCat, setActiveCat] = useState("General");

  useEffect(() => {
    const token = Cookies.get('auth_token');
    if (!token) {
      router.replace('/login');
    }
  }, [router]);

  return (
    <Box minH="100vh" bg={mesaStyles.colors.fondo}>
      <SessionMonitor />

      <MenuHeader />

      <Flex h="calc(100vh - 80px)" flexDirection={{ base: "column", lg: "row" }}>
        <Box flex="1" p={{ base: 3, md: 8 }} overflowY="auto">
          <VStack spacing={{ base: 4, md: 8 }} align="stretch">
            <HStack spacing={0} borderBottom="1px solid" borderColor="gray.100" pb={0} overflowX="auto">
              {categories.map((cat) => (
                <Button
                  key={cat}
                  {...(activeCat === cat ? menuCategoryButtonStyles.active : menuCategoryButtonStyles.inactive)}
                  onClick={() => setActiveCat(cat)}
                >
                  {cat.toUpperCase()}
                </Button>
              ))}
            </HStack>

            <InputGroup size="lg">
              <InputLeftElement pointerEvents="none" h="full" display="flex" alignItems="center">
                <FiSearch color="gray.300" />
              </InputLeftElement>
              <Input
                placeholder={getMensaje(ValidationErrorCodes.BUSCAR_PLATILLO)}
                bg="white" 
                border="none" 
                borderRadius="2xl" 
                boxShadow="0 4px 20px rgba(0,0,0,0.02)"
                fontSize={{ base: "xs", md: "sm" }} 
                fontWeight="600" 
                h={{ base: "50px", md: "70px" }}
              />
            </InputGroup>

            <Center mt={10} flexDirection="column" textAlign="center">
              <Text color="gray.400" fontSize={{ base: "sm", md: "md" }}>
                {getMensaje(ValidationErrorCodes.AGREGAR_PLATILLO)}
              </Text>
            </Center>
          </VStack>
        </Box>

        {!isMobile && (
          <Box {...menuPanelStyles}>
            <OrderContent />
          </Box>
        )}
      </Flex>

      {isMobile && (
        <Button
          position="fixed" 
          bottom="20px" 
          right="20px" 
          h="60px" 
          px={6}
          bg="black" 
          color="white" 
          borderRadius="full" 
          boxShadow="2xl"
          onClick={onOpen} 
          leftIcon={<FiShoppingCart size={18} />} 
          fontWeight="900"
          fontSize="sm"
        >
          {getMensaje(ValidationErrorCodes.PEDIDO_ACTUAL)} (0)
        </Button>
      )}

      <Drawer isOpen={isOpen} placement="right" onClose={onClose} size="md">
        <DrawerOverlay backdropFilter="blur(10px)" />
        <DrawerContent borderLeftRadius="3xl">
          <DrawerCloseButton mt={3} />
          <DrawerHeader borderBottomWidth="0" pt={8} px={6}>
            <Text fontWeight="900" fontSize={{ base: "lg", md: "xl" }}>
              {getMensaje(ValidationErrorCodes.PEDIDO_ACTUAL)}
            </Text>
          </DrawerHeader>
          <DrawerBody px={6} pb={6}>
            <OrderContent />
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </Box>
  );
}

export default function OrdenPage() {
  return (
    <ProtectedRoute>
      <OrdenContent />
    </ProtectedRoute>
  );
}