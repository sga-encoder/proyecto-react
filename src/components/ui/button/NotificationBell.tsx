import { forwardRef } from "react";
import { NotificationBellProps } from "../../../models/Components/ui/button/NotificationBell";
import { BELL_VARIANTS } from "../utils/variants";

/**
 * NotificationBell: Botón circular de notificación con punto animado de badge.
 * Utiliza BELL_VARIANTS para centralizar estilos.
 */
export const NotificationBell = forwardRef<HTMLButtonElement, NotificationBellProps>(({
  onClick,
  notifying = false,
  badgeColor = "orange",
  children,
}, ref) => {
  const badgeColorClasses = {
    orange: "bg-orange-400",
    brand: "bg-brand-500",
    error: "bg-error-500",
  }[badgeColor];

  return (
    <button
      type="button"
      ref={ref}
      className={BELL_VARIANTS.button}
      onClick={onClick}
    >
      {notifying && (
        <span className={`${BELL_VARIANTS.badge} ${badgeColorClasses}`}>
          <span className={`${BELL_VARIANTS.ping} ${badgeColorClasses}`} />
        </span>
      )}
      {children}
    </button>
  );
});

NotificationBell.displayName = "NotificationBell";

export default NotificationBell;
