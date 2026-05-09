import { Link } from "react-router";
import { LinkButtonProps } from "../../../models/Components/ui/button/LinkButton";
import { BUTTON_VARIANTS } from "../utils/variants";
import { cn } from "../utils/propMapper";

/**
 * LinkButton: Enlace de navegación estilizado como botón.
 * Usado para acciones como "Ver todos" en listas/paneles.
 * Utiliza BUTTON_VARIANTS para consistencia.
 */
export const LinkButton: React.FC<LinkButtonProps> = ({
  to,
  children,
  variant = "outline", // Mapeamos secondary a outline para seguir el sistema
}) => {
  const finalClasses = cn(
    BUTTON_VARIANTS.base,
    "block w-full text-center px-4 py-2 text-sm", // Estilos específicos de LinkButton
    BUTTON_VARIANTS.variants[variant as keyof typeof BUTTON_VARIANTS.variants] || BUTTON_VARIANTS.variants.outline
  );

  return (
    <Link to={to} className={finalClasses}>
      {children}
    </Link>
  );
};

export default LinkButton;
