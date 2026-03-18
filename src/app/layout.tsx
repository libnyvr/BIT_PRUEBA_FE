'use client'; 
import { ChakraProvider } from '@chakra-ui/react';
import theme from '../styles/theme'; 
import SessionMonitor from '../components/auth/SessionMonitor'; 
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        <title>BIT GRUB - Restaurante</title>
      </head>
      <body>
        <ChakraProvider theme={theme}>
          <SessionMonitor />
          {children}
        </ChakraProvider>
      </body>
    </html>
  );
}