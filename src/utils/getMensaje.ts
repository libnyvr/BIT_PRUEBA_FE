import { mensajes } from "@/i18n/messages/es";
import { ValidationErrorCodes } from "@/constants/validationCodes";

export function getMensaje(code: ValidationErrorCodes): string {
  return mensajes[code] ?? "Error desconocido";
}