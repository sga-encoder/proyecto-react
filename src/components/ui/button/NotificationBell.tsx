import React from "react";
import { NotificationBellProps } from "../../../models/Components/ui/button/NotificationBell";

/**
 * NotificationBell: Botón circular de notificación con punto animado de badge.
 */
export const NotificationBell = React.forwardRef<HTMLButtonElement, NotificationBellProps>(({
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
      className="dropdown-toggle relative flex items-center justify-center h-11 w-11 rounded-full border border-gray-200 bg-white text-gray-500 transition-colors hover:text-gray-700 hover:bg-gray-100 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
      ref={ref}
      onClick={onClick}
    >
      {notifying && (
        <span className={`absolute right-0 top-0.5 z-10 h-2 w-2 rounded-full ${badgeColorClasses} flex`}>
          <span className={`absolute inline-flex w-full h-full rounded-full opacity-75 animate-ping ${badgeColorClasses}`} />
        </span>
      )}
      {children}
    </button>
  );
});

export default NotificationBell;
