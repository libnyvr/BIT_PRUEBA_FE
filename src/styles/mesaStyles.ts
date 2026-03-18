export const mesaStyles = {
  colors: {
    activo: "#00B894",      
    inactivo: "#FF7675",    
    titulo: "#2D3436",      
    subtitulo: "#636E72",   
    fondo: "#F1F2F6",       
    botonOscuro: "#1a2634", 
  },
  card: {
    base: {
      bg: "white",
      borderRadius: { base: "20px", md: "24px" },
      boxShadow: "0 6px 15px rgba(0,0,0,0.03)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center" as const,
      position: "relative" as const,
      overflow: "hidden",
      aspectRatio: "1 / 1",
      width: "100%",
      minW: { base: "140px", md: "170px" },
    },
  },
};