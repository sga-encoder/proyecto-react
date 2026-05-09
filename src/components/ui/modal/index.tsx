import { Dialog, DialogPanel, Transition, TransitionChild } from "@headlessui/react";
import React, { Fragment } from "react";
import Box from "../layout/Box";
import Flex from "../layout/Flex";
import Surface from "../layout/Surface";
import IconButton from "../button/IconButton";

import { ModalProps } from "../../../models/Components/ui/modal/Modal";
import { cn, getLayoutClasses, getVisualClasses } from "../utils/propMapper";

/**
 * Modal: Componente base para diálogos, refactorizado con componentes atómicos.
 */
export const Modal: React.FC<ModalProps> = (props) => {
  const {
    isOpen,
    onClose,
    children,
    className,
    showCloseButton = true,
    isFullscreen = false,
    maxW,
    ...rest
  } = props;
  
  const showModal = Boolean(isOpen);

  const classes = cn(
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

        {/* Center container */}
        <Flex
          position="fixed"
          inset={0}
          align="center"
          justify="center"
          overflow="auto"
          p={4}
          smP={6}
        >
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
              as={Surface}
              variant="none"
              w="full"
              h={isFullscreen ? "full" : undefined}
              rounded={isFullscreen ? "none" : "3xl"}
              bg="white"
              darkBg="gray-900"
              shadow="theme-xl"
              maxW={maxW}
              position="relative"
              className={classes}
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
            </DialogPanel>
          </TransitionChild>
        </Flex>
      </Dialog>
    </Transition>
  );
};

export default Modal;
