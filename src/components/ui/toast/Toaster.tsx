import { Toaster as Sonner, toast } from "sonner";
import { useTheme } from "../../../context/ThemeContext";

/**
 * Custom Toaster component that integrates with the application's theme and styles.
 * Use this in the root of your application (App.tsx).
 */
export const Toaster = () => {
  const { theme } = useTheme();

  return (
    <Sonner
      theme={theme as "light" | "dark"}
      className="toaster group"
      richColors
      closeButton
      position="top-right"
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-white group-[.toaster]:text-gray-800 group-[.toaster]:border-gray-200 group-[.toaster]:shadow-lg dark:group-[.toaster]:bg-gray-900 dark:group-[.toaster]:text-white dark:group-[.toaster]:border-gray-800 dark:group-[.toaster]:shadow-2xl",
          description: "group-[.toast]:text-gray-500 dark:group-[.toast]:text-gray-400",
          actionButton:
            "group-[.toast]:bg-brand-500 group-[.toast]:text-white dark:group-[.toast]:bg-brand-600",
          cancelButton:
            "group-[.toast]:bg-gray-100 group-[.toast]:text-gray-800 dark:group-[.toast]:bg-gray-800 dark:group-[.toast]:text-gray-200",
          success: "group-[.toast]:!text-success-600 dark:group-[.toast]:!text-success-400",
          error: "group-[.toast]:!text-error-600 dark:group-[.toast]:!text-error-400",
          warning: "group-[.toast]:!text-warning-600 dark:group-[.toast]:!text-warning-400",
          info: "group-[.toast]:!text-blue-600 dark:group-[.toast]:!text-blue-400",
        },
      }}
    />
  );
};

export { toast };
