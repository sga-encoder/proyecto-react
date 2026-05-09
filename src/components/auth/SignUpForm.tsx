import * as Yup from "yup";
import { ChevronLeftIcon } from "../../icons";
import FormComponent from "../form/core/FormComponent";
import { PageConfig } from "../../models/Components/form/core/FormComponent";
import { OAUTH_BUTTON_VARIANTS } from "../ui/utils/variants";
import Flex from "../ui/layout/Flex";
import Box from "../ui/layout/Box";
import Heading from "../ui/typography/Heading";
import Text from "../ui/typography/Text";
import Link from "../ui/Link";

export default function SignUpForm() {
  const handleSignUp = async (values: any) => {
    try {
      console.log("Registrando usuario:", values);
    } catch (error) {
      console.error("Error al registrarse", error);
    }
  };

  const signUpPages: PageConfig[] = [
    {
      sections: [
        [
          {
            type: "text",
            name: "fname",
            label: "First Name",
            placeholder: "Enter your first name",
            validation: Yup.string().required("El nombre es obligatorio")
          },
          {
            type: "text",
            name: "lname",
            label: "Last Name",
            placeholder: "Enter your last name",
            validation: Yup.string().required("El apellido es obligatorio")
          }
        ],
        [
          {
            type: "email",
            name: "email",
            label: "Email",
            placeholder: "Enter your email",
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
            name: "agreeToTerms",
            label: "By creating an account means you agree to the Terms and Conditions, and our Privacy Policy",
            validation: Yup.boolean().oneOf([true], "Debes aceptar los términos y condiciones").required()
          }
        ]
      ]
    }
  ];

  return (
    <Flex direction="col" flex={1} w="full" lgW="1/2" overflowY="auto" noScrollbar>
      <Box w="full" maxW="md" mx="auto" mb={5} smPt={10}>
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
              Sign Up
            </Heading>
            <Text size="sm" color="muted">
              Enter your email and password to sign up!
            </Text>
          </Box>

          <Box>
            <Box display="grid" cols={1} gap={3} smCols={2} smGap={5}>
              <button className={OAUTH_BUTTON_VARIANTS.base}>
                <GoogleIcon />
                Sign up with Google
              </button>
              <button className={OAUTH_BUTTON_VARIANTS.base}>
                <XIcon />
                Sign up with X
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

            <FormComponent
              pages={signUpPages}
              onSubmit={handleSignUp}
              submitLabel="Sign up"
              className="space-y-0"
            />

            <Box mt={5}>
              <Text size="sm" align="center" smAlign="start">
                Already have an account? {""}
                <Link
                  to="/signin"
                  textColor="brand-500"
                  hoverColor="brand-600"
                  darkColor="brand-400"
                >
                  Sign In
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

const XIcon = () => (
  <svg width="21" className="fill-current" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M15.6705 1.875H18.4272L12.4047 8.75833L19.4897 18.125H13.9422L9.59717 12.4442L4.62554 18.125H1.86721L8.30887 10.7625L1.51221 1.875H7.20054L11.128 7.0675L15.6705 1.875ZM14.703 16.475H16.2305L6.37054 3.43833H4.73137L14.703 16.475Z" />
  </svg>
);
