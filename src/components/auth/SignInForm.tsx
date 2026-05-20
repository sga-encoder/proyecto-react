/* eslint-disable @typescript-eslint/no-explicit-any */
import { useLocation, useNavigate } from "react-router";
import { useState } from "react";
import * as Yup from "yup";
import { ChevronLeftIcon } from "../../icons";
import FormComponent from "../form/core/FormComponent";
import { PageConfig } from "../../models/Components/form/core/FormComponent";
import SecurityService from "../../services/securityService";
import { OAUTH_BUTTON_VARIANTS } from "../ui/utils/variants";
import Flex from "../ui/layout/Flex";
import Box from "../ui/layout/Box";
import Heading from "../ui/typography/Heading";
import Text from "../ui/typography/Text";
import Link from "../ui/Link";
import { toast } from "sonner";

export default function SignInForm() {
  const location = useLocation();
  const navigate = useNavigate();
  const [loadingGoogle, setLoadingGoogle] = useState(false);
  const [loadingGithub, setLoadingGithub] = useState(false);
  const initialState = location.state as { authMessage?: string; authMessageType?: "error" | "warning" } | null;
  const [authNotice, setAuthNotice] = useState<{
    message: string;
    type: "error" | "warning";
  } | null>(initialState?.authMessage ? {
    message: initialState.authMessage,
    type: initialState.authMessageType ?? "warning",
  } : null);

  const showAuthError = (error: any) => {
    if (error?.code === "USER_NOT_REGISTERED") {
      const message = error.message || "Usuario no registrado en el sistema. Haz Sign Up para continuar.";
      setAuthNotice({ message, type: "error" });
      navigate("/auth/signup", {
        state: {
          authMessage: message,
          authMessageType: "error",
        },
      });
      return;
    }

    if (error?.code === "USER_PENDING_APPROVAL") {
      const message = error.message || "Tu usuario está esperando la aprobación del administrador.";
      setAuthNotice({ message, type: "warning" });
      toast.error(message);
      return;
    }

    const message = error?.message || "Error al iniciar sesión";
    setAuthNotice({ message, type: "error" });
    toast.error(message);
  };

  const handleLogin = async (values: any) => {
    try {
      const response = await SecurityService.login(values);
      console.log('Usuario autenticado:', response);
      navigate("/");
    } catch (error) {
      console.error('Error al iniciar sesión', error);
      setAuthNotice({ message: "Error al iniciar sesión", type: "error" });
      toast.error('Error al iniciar sesión');
    }
  };

  const handleGoogleSignIn = async () => {
    setLoadingGoogle(true);
    try {
      await SecurityService.loginWithGoogle();
      navigate("/");
    } catch (error: any) {
      console.error('Error Google sign in:', error);
      showAuthError(error);
    } finally {
      setLoadingGoogle(false);
    }
  };

  const handleGithubSignIn = async () => {
    setLoadingGithub(true);
    try {
      await SecurityService.loginWithGitHub();
      navigate("/");
    } catch (error: any) {
      console.error('Error GitHub sign in:', error);
      showAuthError(error);
    } finally {
      setLoadingGithub(false);
    }
  };

  const loginPages: PageConfig[] = [
    {
      sections: [
        [
          {
            type: "email",
            name: "email",
            label: "Email",
            placeholder: "info@gmail.com",
            validation: Yup.string().email("Email inválido").required("El email es obligatorio")
          }
        ],
        [
          {
            type: "password",
            name: "password",
            label: "Password",
            placeholder: "Enter your password",
            validation: Yup.string().min(6, "La contraseña debe tener al menos 6 caracteres").required("La contraseña es obligatoria")
          }
        ],
        [
          {
            type: "checkbox",
            name: "rememberMe",
            label: "Keep me logged in",
          }
        ]
      ]
    }
  ];

  return (
    <Flex direction="col" flex={1}>
      <Box w="full" maxW="md" pt={10} mx="auto">
        <Link
          to="/"
          display="inline-flex"
          align="center"
          size="sm"
          color="muted"
          transition="colors"
          hoverColor="gray-700"
          darkHoverColor="gray-300"
        >
          <ChevronLeftIcon className="size-5" />
          Back to dashboard
        </Link>
      </Box>

      <Flex direction="col" justify="center" flex={1} w="full" maxW="md" mx="auto">
        <Box>
          <Box mb={5} smMb={8}>
            <Heading level={1} mb={2} size="sm" smSize="md">
              Sign In
            </Heading>
            <Text size="sm" color="muted">
              Enter your email and password to sign in!
            </Text>
          </Box>

          <Box>
            {authNotice && (
              <div
                className={`mb-5 rounded-2xl border px-4 py-3 text-sm shadow-sm ${
                  authNotice.type === "warning"
                    ? "border-amber-200 bg-amber-50 text-amber-800"
                    : "border-rose-200 bg-rose-50 text-rose-700"
                }`}
              >
                {authNotice.message}
              </div>
            )}

            <Box display="grid" cols={1} gap={3} smCols={2} smGap={5}>
              <button
                className={OAUTH_BUTTON_VARIANTS.base}
                onClick={handleGoogleSignIn}
                disabled={loadingGoogle}
              >
                {loadingGoogle ? 'Loading...' : (
                  <>
                    <GoogleIcon />
                    Sign in with Google
                  </>
                )}
              </button>
              <button
                className={OAUTH_BUTTON_VARIANTS.base}
                onClick={handleGithubSignIn}
                disabled={loadingGithub}
              >
                {loadingGithub ? 'Loading...' : (
                  <>
                    <GithubIcon />
                    Sign in with GitHub
                  </>
                )}
              </button>
            </Box>

            <Box position="relative" py={3} smPy={5}>
              <Box position="absolute" inset={0} display="flex" align="center">
                <Box w="full" borderT darkBorder="gray-800" />
              </Box>
              <Flex position="relative" justify="center">
                <Text
                  as="span"
                  p={2}
                  smPx={5}
                  smPy={2}
                  size="sm"
                  color="muted"
                  bg="white"
                  darkBg="gray-900"
                >
                  Or
                </Text>
              </Flex>
            </Box>

            <Box position="relative">
              <FormComponent
                pages={loginPages}
                onSubmit={handleLogin}
                submitLabel="Sign in"
                className="space-y-0"
              />
              <Link
                to="/reset-password"
                position="absolute"
                right={0}
                top={175}
                size="sm"
                textColor="brand-500"
                hoverColor="brand-600"
                darkColor="brand-400"
                zIndex={10}
              >
                Forgot password?
              </Link>
            </Box>

            <Box mt={5}>
              <Text size="sm" align="center" smAlign="start">
                Don&apos;t have an account? {""}
                <Link
                  to="/auth/signup"
                  textColor="brand-500"
                  hoverColor="brand-600"
                  darkColor="brand-400"
                >
                  Sign Up
                </Link>
              </Text>
            </Box>
          </Box>
        </Box>
      </Flex>
    </Flex>
  );
}

const GoogleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M18.7511 10.1944C18.7511 9.47495 18.6915 8.94995 18.5626 8.40552H10.1797V11.6527H15.1003C15.0011 12.4597 14.4654 13.675 13.2749 14.4916L13.2582 14.6003L15.9087 16.6126L16.0924 16.6305C17.7788 15.1041 18.7511 12.8583 18.7511 10.1944Z" fill="#4285F4" />
    <path d="M10.1788 18.75C12.5895 18.75 14.6133 17.9722 16.0915 16.6305L13.274 14.4916C12.5201 15.0068 11.5081 15.3666 10.1788 15.3666C7.81773 15.3666 5.81379 13.8402 5.09944 11.7305L4.99473 11.7392L2.23868 13.8295L2.20264 13.9277C3.67087 16.786 6.68674 18.75 10.1788 18.75Z" fill="#34A853" />
    <path d="M5.10014 11.7305C4.91165 11.186 4.80257 10.6027 4.80257 9.99992C4.80257 9.3971 4.91165 8.81379 5.09022 8.26935L5.08523 8.1534L2.29464 6.02954L2.20333 6.0721C1.5982 7.25823 1.25098 8.5902 1.25098 9.99992C1.25098 11.4096 1.5982 12.7415 2.20333 13.9277L5.10014 11.7305Z" fill="#FBBC05" />
    <path d="M10.1789 4.63331C11.8554 4.63331 12.9864 5.34303 13.6312 5.93612L16.1511 3.525C14.6035 2.11528 12.5895 1.25 10.1789 1.25C6.68676 1.25 3.67088 3.21387 2.20264 6.07218L5.08953 8.26943C5.81381 6.15972 7.81776 4.63331 10.1789 4.63331Z" fill="#EB4335" />
  </svg>
);

const GithubIcon = () => (
  <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="fill-current">
    <path d="M10.5 0C4.977 0 0.5 4.477 0.5 10c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.868-.013-1.703-2.782.603-3.369-1.343-3.369-1.343-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.544 2.914 1.186.092-.923.35-1.544.637-1.9-2.22-.252-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.252-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025.8-.222 1.655-.333 2.505-.337.85.004 1.705.115 2.506.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.395.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C18.137 18.168 21 14.42 21 10c0-5.523-4.477-10-10-10Z"/>
  </svg>
);

