export const formatLabel = (text: string): string => {
  return text
    .replace(/([A-Z])/g, ' $1') // Agrega espacio antes de mayúsculas
    .replace(/^./, (char) => char.toUpperCase()) // Capitaliza la primera letra
    .trim();
};