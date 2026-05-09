import React from "react";
import { useModal } from "../../hooks/useModal";
import { Modal } from "../ui/modal";
import Button from "../ui/button/Button";
import IconButton from "../ui/button/IconButton";
import Surface from "../ui/layout/Surface";
import Flex from "../ui/layout/Flex";
import Box from "../ui/layout/Box";
import Heading from "../ui/typography/Heading";
import Text from "../ui/typography/Text";
import FormComponent from "../form/core/FormComponent";

export default function UserMetaCard() {
  const { isOpen, openModal, closeModal } = useModal();
  
  const handleSave = () => {
    console.log("Saving changes...");
    closeModal();
  };

  return (
    <>
      <Surface variant="card" p={5} lgP={6}>
        <Flex direction="col" gap={5} xlDirection="row" xlAlign="center" xlJustify="between">
          <Flex direction="col" align="center" w="full" gap={6} xlDirection="row">
            {/* Avatar */}
            <Box w={20} h={20} overflow="hidden" border rounded="full" darkBorder="gray-800">
              <img src="/images/user/owner.jpg" alt="user" className="w-full h-full object-cover" />
            </Box>

            {/* Info */}
            <Box order={3} xlOrder={2}>
              <Heading level={4} mb={2} textAlign="center" xlTextAlign="left">
                Musharof Chowdhury
              </Heading>
              <Flex direction="col" align="center" gap={1} xlDirection="row" xlGap={3} xlAlign="start">
                <Text color="muted" size="sm">Team Manager</Text>
                <Box display="none" xlDisplay="block" w="px" h={3.5} bg="gray-300" darkBg="gray-700" />
                <Text color="muted" size="sm">Arizona, United States</Text>
              </Flex>
            </Box>

            {/* Social Links */}
            <Flex align="center" order={2} gap={2} grow={1} xlOrder={3} xlJustify="end">
              <SocialLink href="https://www.facebook.com/PimjoHQ" icon={<FacebookIcon />} />
              <SocialLink href="https://x.com/PimjoHQ" icon={<TwitterIcon />} />
              <SocialLink href="https://www.linkedin.com/company/pimjo" icon={<LinkedinIcon />} />
              <SocialLink href="https://instagram.com/PimjoHQ" icon={<InstagramIcon />} />
            </Flex>
          </Flex>

          {/* Edit Button */}
          <Button 
            onClick={openModal} 
            variant="outline" 
            rounded="full" 
            w="full" 
            lgW="auto"
            startIcon={<EditIcon />}
          >
            Edit
          </Button>
        </Flex>
      </Surface>

      <Modal isOpen={isOpen} onClose={closeModal} maxW="md">
        <Surface variant="card" p={4} lgP={11} rounded="3xl">
          <Box px={2} pr={14}>
            <Heading level={4} mb={2}>Edit Personal Information</Heading>
            <Text color="muted" size="sm" mb={6} lgMb={7}>
              Update your details to keep your profile up-to-date.
            </Text>
          </Box>
          
          <FormComponent
            submitLabel="Save Changes"
            onCancel={closeModal}
            onSubmit={handleSave}
            initialValues={{
              facebook: "https://www.facebook.com/PimjoHQ",
              xcom: "https://x.com/PimjoHQ",
              linkedin: "https://www.linkedin.com/company/pimjo",
              instagram: "https://instagram.com/PimjoHQ",
              firstName: "Musharof",
              lastName: "Chowdhury",
              email: "randomuser@pimjo.com",
              phone: "+09 363 398 46",
              bio: "Team Manager"
            }}
            pages={[{
              sections: [
                [
                  { type: "custom", render: () => <Heading level={5} mb={5} lgMb={6}>Social Links</Heading> }
                ],
                [
                  { name: "facebook", label: "Facebook", type: "text" },
                  { name: "xcom", label: "X.com", type: "text" }
                ],
                [
                  { name: "linkedin", label: "Linkedin", type: "text" },
                  { name: "instagram", label: "Instagram", type: "text" }
                ],
                [
                  { type: "custom", render: () => <Heading level={5} mt={7} mb={5} lgMb={6}>Personal Information</Heading> }
                ],
                [
                  { name: "firstName", label: "First Name", type: "text" },
                  { name: "lastName", label: "Last Name", type: "text" }
                ],
                [
                  { name: "email", label: "Email Address", type: "email" },
                  { name: "phone", label: "Phone", type: "text" }
                ],
                [
                  { name: "bio", label: "Bio", type: "text" }
                ]
              ]
            }]}
          />
        </Surface>
      </Modal>
    </>
  );
}

// --- Internal Components ---

const SocialLink = ({ href, icon }: { href: string; icon: React.ReactNode }) => (
  <IconButton
    as="a"
    href={href}
    target="_blank"
    rel="noopener"
    variant="outline"
    shape="circle"
    size="md"
    bg="white"
    darkBg="gray-800"
    shadow="theme-xs"
  >
    {icon}
  </IconButton>
);

const FacebookIcon = () => (
  <svg className="fill-current" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M11.6666 11.2503H13.7499L14.5833 7.91699H11.6666V6.25033C11.6666 5.39251 11.6666 4.58366 13.3333 4.58366H14.5833V1.78374C14.3118 1.7477 13.2858 1.66699 12.2023 1.66699C9.94025 1.66699 8.33325 3.04771 8.33325 5.58342V7.91699H5.83325V11.2503H8.33325V18.3337H11.6666V11.2503Z" />
  </svg>
);

const TwitterIcon = () => (
  <svg className="fill-current" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M15.1708 1.875H17.9274L11.9049 8.75833L18.9899 18.125H13.4424L9.09742 12.4442L4.12578 18.125H1.36745L7.80912 10.7625L1.01245 1.875H6.70078L10.6283 7.0675L15.1708 1.875ZM14.2033 16.475H15.7308L5.87078 3.43833H4.23162L14.2033 16.475Z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg className="fill-current" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5.78381 4.16645C5.78351 4.84504 5.37181 5.45569 4.74286 5.71045C4.11391 5.96521 3.39331 5.81321 2.92083 5.32613C2.44836 4.83904 2.31837 4.11413 2.59216 3.49323C2.86596 2.87233 3.48886 2.47942 4.16715 2.49978C5.06804 2.52682 5.78422 3.26515 5.78381 4.16645ZM5.83381 7.06645H2.50048V17.4998H5.83381V7.06645ZM11.1005 7.06645H7.78381V17.4998H11.0672V12.0248C11.0672 8.97475 15.0422 8.69142 15.0422 12.0248V17.4998H18.3338V10.8914C18.3338 5.74978 12.4505 5.94145 11.0672 8.46642L11.1005 7.06645Z" />
  </svg>
);

const InstagramIcon = () => (
  <svg className="fill-current" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10.8567 1.66699C11.7946 1.66854 12.2698 1.67351 12.6805 1.68573L12.8422 1.69102C13.0291 1.69766 13.2134 1.70599 13.4357 1.71641C14.3224 1.75738 14.9273 1.89766 15.4586 2.10391C16.0078 2.31572 16.4717 2.60183 16.9349 3.06503C17.3974 3.52822 17.6836 3.99349 17.8961 4.54141C18.1016 5.07197 18.2419 5.67753 18.2836 6.56433C18.2935 6.78655 18.3015 6.97088 18.3081 7.15775L18.3133 7.31949C18.3255 7.73011 18.3311 8.20543 18.3328 9.1433L18.3335 9.76463C18.3336 9.84055 18.3336 9.91888 18.3336 9.99972L18.3335 10.2348L18.333 10.8562C18.3314 11.794 18.3265 12.2694 18.3142 12.68L18.3089 12.8417C18.3023 13.0286 18.294 13.213 18.2836 13.4351C18.2426 14.322 18.1016 14.9268 17.8961 15.458C17.6842 16.0074 17.3974 16.4713 16.9349 16.9345C16.4717 17.397 16.0057 17.6831 15.4586 17.8955C14.9273 18.1011 14.3224 18.2414 13.4357 18.2831C13.2134 18.293 13.0291 18.3011 12.8422 18.3076L12.8422 18.3076C12.8422 18.3076 12.8422 18.3076 12.8422 18.3076ZM10.0002 5.83308C7.69781 5.83308 5.83356 7.69935 5.83356 9.99972C5.83356 12.3021 7.69984 14.1664 10.0002 14.1664C12.3027 14.1664 14.1669 12.3001 14.1669 9.99972C14.1669 7.69732 12.3006 5.83308 10.0002 5.83308ZM10.0002 7.49974C11.381 7.49974 12.5002 8.61863 12.5002 9.99972C12.5002 11.3805 11.3813 12.4997 10.0002 12.4997C8.6195 12.4997 7.50023 11.3809 7.50023 9.99972C7.50023 8.61897 8.61908 7.49974 10.0002 7.49974ZM14.3752 4.58308C13.8008 4.58308 13.3336 5.04967 13.3336 5.62403C13.3336 6.19841 13.8002 6.66572 14.3752 6.66572C14.9496 6.66572 15.4169 6.19913 15.4169 5.62403C15.4169 5.04967 14.9488 4.58236 14.3752 4.58308Z" />
  </svg>
);

const EditIcon = () => (
  <svg className="fill-current" width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M15.0911 2.78206C14.2125 1.90338 12.7878 1.90338 11.9092 2.78206L4.57524 10.116C4.26682 10.4244 4.0547 10.8158 3.96468 11.2426L3.31231 14.3352C3.25997 14.5833 3.33653 14.841 3.51583 15.0203C3.69512 15.1996 3.95286 15.2761 4.20096 15.2238L7.29355 14.5714C7.72031 14.4814 8.11172 14.2693 8.42013 13.9609L15.7541 6.62695C16.6327 5.74827 16.6327 4.32365 15.7541 3.44497L15.0911 2.78206ZM12.9698 3.84272C13.2627 3.54982 13.7376 3.54982 14.0305 3.84272L14.6934 4.50563C14.9863 4.79852 14.9863 5.2734 14.6934 5.56629L14.044 6.21573L12.3204 4.49215L12.9698 3.84272ZM11.2597 5.55281L5.6359 11.1766C5.53309 11.2794 5.46238 11.4099 5.43238 11.5522L5.01758 13.5185L6.98394 13.1037C7.1262 13.0737 7.25666 13.003 7.35947 12.9002L12.9833 7.27639L11.2597 5.55281Z" />
  </svg>
);
