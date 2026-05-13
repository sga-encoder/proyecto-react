import { Dialog, DialogPanel, Transition, TransitionChild } from "@headlessui/react";
import React, { Fragment } from "react";
import Box from "../layout/Box";
import Surface from "../layout/Surface";
import IconButton from "../button/IconButton";

import { ModalProps, ModalSize } from "../../../models/Components/ui/modal/Modal";
import { cn, getLayoutClasses, getVisualClasses } from "../utils/propMapper";

// ─── Mapa de tamaño semántico → token Tailwind ───────────────────────────────
const SIZE_TO_MAX_W: Record<ModalSize, string> = {
  sm: "sm",
  md: "md",
  lg: "lg",
  xl: "xl",
  "2xl": "2xl",
  "3xl": "3xl",
  "4xl": "4xl",
  "5xl": "5xl",
  full: "full",
};

/**
 * Modal: Componente base para diálogos.
 *
 * Uso recomendado con `size` semántico:
 *   <Modal size="md" ...>     ← formularios pequeños
 *   <Modal size="2xl" ...>    ← formularios compuestos
 *
 * Uso con ancho responsivo explícito:
 *   <Modal maxW={450} mdMaxW={700} ...>
 *
 * Notas de responsive:
 * - En mobile (<sm) el modal siempre ocupa w-full con padding lateral de p-4.
 * - En sm+ el contenedor agrega sm:p-6 para separarlo de los bordes.
 * - El ancho máximo se aplica vía maxW / smMaxW / mdMaxW sobre el Surface.
 */
export const Modal: React.FC<ModalProps> = (props) => {
  const {
    isOpen,
    onClose,
    children,
    className,
    showCloseButton = true,
    isFullscreen = false,
    size,
    maxW,
    smMaxW,
    mdMaxW,
    lgMaxW,
    ...rest
  } = props;

  const showModal = Boolean(isOpen);

  // Si se pasa `size`, convierte a maxW Tailwind (solo si no hay maxW explícito)
  const resolvedMaxW: ModalProps["maxW"] = maxW ?? (size ? SIZE_TO_MAX_W[size] : undefined);

  const surfaceClasses = cn(
    "transition-all duration-300 ease-in-out",
    getLayoutClasses(rest),
    getVisualClasses(rest),
    className
  );

  return (
    <Transition show={showModal} as={Fragment}>
      <Dialog onClose={onClose} className="relative z-99999">

        {/* Backdrop */}
        {!isFullscreen && (
          <TransitionChild
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <Box
              position="fixed"
              inset={0}
              bg="gray-400"
              className="bg-opacity-50 backdrop-blur-[32px]"
              aria-hidden="true"
            />
          </TransitionChild>
        )}

        {/* Scroll wrapper: ocupa todo el viewport y permite scroll cuando el modal es alto */}
        <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
          {/* 
            min-h-full: el contenedor ocupa al menos 100% del alto.
            flex + items-center: centra verticalmente cuando el modal es corto.
            Si el modal supera el alto, crece naturalmente y el scroll externo lo maneja.
          */}
          <div className="flex min-h-full items-center justify-center p-4 sm:p-6">
            <TransitionChild
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95 translate-y-4 sm:translate-y-0"
              enterTo="opacity-100 scale-100 translate-y-0"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <DialogPanel
                className={cn(
                  "w-full flex justify-center my-auto transition-all",
                  isFullscreen && "h-screen"
                )}
              >
                <Surface
                  variant="none"
                  w="full"
                  h={isFullscreen ? "full" : undefined}
                  rounded={isFullscreen ? "none" : "3xl"}
                  bg="white"
                  darkBg="gray-900"
                  shadow="theme-xl"
                  position="relative"
                  maxW={resolvedMaxW}
                  smMaxW={smMaxW}
                  mdMaxW={mdMaxW}
                  lgMaxW={lgMaxW}
                  className={surfaceClasses}
                  {...rest}
                >
                  {showCloseButton && (
                    <IconButton
                      onClick={onClose}
                      variant="ghost"
                      shape="circle"
                      size="md"
                      position="absolute"
                      right={3}
                      top={3}
                      p={0}
                      aria-label="Cerrar"
                      className="z-10"
                    >
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M6.04289 16.5413C5.65237 16.9318 5.65237 17.565 6.04289 17.9555C6.43342 18.346 7.06658 18.346 7.45711 17.9555L11.9987 13.4139L16.5408 17.956C16.9313 18.3466 17.5645 18.3466 17.955 17.956C18.3455 17.5655 18.3455 16.9323 17.955 16.5418L13.4129 11.9997L17.955 7.4576C18.3455 7.06707 18.3455 6.43391 17.955 6.04338C17.5645 5.65286 16.9313 5.65286 16.5408 6.04338L11.9987 10.5855L7.45711 6.0439C7.06658 5.65338 6.43342 5.65338 6.04289 6.0439C5.65237 6.43442 5.65237 7.06759 6.04289 7.45811L10.5845 11.9997L6.04289 16.5413Z"
                          fill="currentColor"
                        />
                      </svg>
                    </IconButton>
                  )}
                  <Box>{children}</Box>
                </Surface>
              </DialogPanel>
            </TransitionChild>
          </div>
        </div>

      </Dialog>
    </Transition>
  );
};

export default Modal;
