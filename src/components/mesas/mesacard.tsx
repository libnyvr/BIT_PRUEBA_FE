"use client";
import {
  Box, Text, VStack, Button,
  Modal, ModalOverlay, ModalContent, ModalBody,
  IconButton,
  useDisclosure
} from '@chakra-ui/react';
import { useRouter } from 'next/navigation';
import { IoMdClose } from "react-icons/io";
import { MesaDTO } from '../../services/tableService';
import { mesaStyles } from '../../styles/mesaStyles';
import { getMensaje } from '@/utils/getMensaje';
import { ValidationErrorCodes } from '@/constants/validationCodes';

interface Props {
  mesa: MesaDTO;
  onCambiarEstado: (id: number, nuevoEstado: number) => void;
}

export const MesaCard = ({ mesa, onCambiarEstado }: Props) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const router = useRouter();

  const isActivo = mesa.estado === "Disponible" || mesa.estado === "Activo" || String(mesa.estado) === "1";
  const statusColor = isActivo ? mesaStyles.colors.activo : mesaStyles.colors.inactivo;

  return (
    <>
      <Box
        {...mesaStyles.card.base}
        cursor="pointer"
        onClick={onOpen}
        transition="all 0.3s ease"
        _hover={{ transform: "scale(1.05)", boxShadow: "xl" }}
      >
        <Box position="absolute" left="0" top="25%" h="50%" w="5px" bg={statusColor} borderRadius="0 5px 5px 0" />
        <Box position="absolute" right="0" top="25%" h="50%" w="5px" bg={statusColor} borderRadius="5px 0 0 5px" />
        <Box position="absolute" top="15px" right="15px" w="8px" h="8px" borderRadius="full" bg={statusColor} />

        <VStack spacing={2}>
          <Text fontSize={{ base: "4xl", md: "5xl" }} fontWeight="900" color={mesaStyles.colors.titulo} lineHeight="1">
            {mesa.numero < 10 ? `0${mesa.numero}` : mesa.numero}
          </Text>
          <Text fontSize="10px" fontWeight="800" color="gray.400" textTransform="uppercase">
            {isActivo ? getMensaje(ValidationErrorCodes.ACTIVO) : getMensaje(ValidationErrorCodes.INACTIVO)}
          </Text>
        </VStack>
      </Box>

      <Modal isOpen={isOpen} onClose={onClose} isCentered size={{ base: "xs", md: "sm" }}>
        <ModalOverlay backdropFilter="blur(15px)" bg="blackAlpha.800" />
        <ModalContent bg="#2d3436" borderRadius="3xl" p={10}>
          <IconButton
            aria-label={getMensaje(ValidationErrorCodes.CERRAR_BUTTON)}
            icon={<IoMdClose size={22} />}
            onClick={onClose}
            variant="ghost"
            color="whiteAlpha.500"
            borderRadius="full"
            position="absolute"
            top={3}
            right={3}
            _hover={{
              bg: "whiteAlpha.100",
              color: "white",
              transform: "scale(1.2)"
            }}
            _active={{ bg: "transparent" }}
          />
          <ModalBody p={0}>
            <VStack spacing={6} align="stretch">
              <Text color="white" textAlign="center" fontSize="2xl" fontWeight="900" mb={2}>
                {getMensaje(ValidationErrorCodes.MESA_LABEL)} {mesa.numero}
              </Text>

              <Button
                h="65px" borderRadius="2xl" bg={mesaStyles.colors.activo} color="white" fontWeight="800"
                _hover={{ opacity: 0.9, transform: "translateY(-2px)" }}
                onClick={() => { onCambiarEstado(mesa.idMesa, 1); onClose(); }}
              >
                {getMensaje(ValidationErrorCodes.ACTIVO)}
              </Button>

              <Button
                h="65px" borderRadius="2xl" bg={mesaStyles.colors.inactivo} color="white" fontWeight="800"
                _hover={{ opacity: 0.9, transform: "translateY(-2px)" }}
                onClick={() => { onCambiarEstado(mesa.idMesa, 2); onClose(); }}
              >
                {getMensaje(ValidationErrorCodes.INACTIVO)}
              </Button>

              <Button
                h="65px" borderRadius="2xl" bg="#0984e3" color="white" fontWeight="800"
                boxShadow="0 4px 15px rgba(9, 132, 227, 0.3)"
                _hover={{ bg: "#0873c4", transform: "translateY(-2px)" }}
                onClick={() => router.push(`/mesas/${mesa.idMesa}/orden`)}
              >
                {getMensaje(ValidationErrorCodes.ORDEN_BUTTON)}
              </Button>

            </VStack>
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
};