import { useModal } from "../../hooks/useModal";
import { Modal } from "../ui/modal";
import Button from "../ui/button/Button";
import FormComponent from "../form/core/FormComponent";
import Surface from "../ui/layout/Surface";
import Flex from "../ui/layout/Flex";
import Box from "../ui/layout/Box";
import Heading from "../ui/typography/Heading";
import Text from "../ui/typography/Text";

export default function UserInfoCard() {
  const { isOpen, openModal, closeModal } = useModal();
  
  const handleSave = () => {
    console.log("Saving changes...");
    closeModal();
  };

  return (
    <Surface variant="card" p={5} lgP={6}>
      <Flex variant="responsive-split">
        <Box>
          <Heading level={4} mb={0} lgMb={6}>Personal Information</Heading>

          <Box display="grid" cols={1} gap={4} lgCols={2} lgGap={7} xxlGapX={32}>
            <InfoField label="First Name" value="Musharof" />
            <InfoField label="Last Name" value="Chowdhury" />
            <InfoField label="Email address" value="randomuser@pimjo.com" />
            <InfoField label="Phone" value="+09 363 398 46" />
            <InfoField label="Bio" value="Team Manager" />
          </Box>
        </Box>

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

      <Modal isOpen={isOpen} onClose={closeModal} className="max-w-[700px] m-4">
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
              firstName: "Musharof",
              lastName: "Chowdhury",
              email: "randomuser@pimjo.com",
              phone: "+09 363 398 46",
              bio: "Team Manager"
            }}
            pages={[{
              title: "Personal Information",
              sections: [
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
    </Surface>
  );
}

// --- Internal Components ---

const InfoField = ({ label, value }: { label: string; value: string }) => (
  <Box>
    <Text color="muted" size="xs" mb={2}>{label}</Text>
    <Text weight="medium" size="sm">{value}</Text>
  </Box>
);

const EditIcon = () => (
  <svg className="fill-current" width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M15.0911 2.78206C14.2125 1.90338 12.7878 1.90338 11.9092 2.78206L4.57524 10.116C4.26682 10.4244 4.0547 10.8158 3.96468 11.2426L3.31231 14.3352C3.25997 14.5833 3.33653 14.841 3.51583 15.0203C3.69512 15.1996 3.95286 15.2761 4.20096 15.2238L7.29355 14.5714C7.72031 14.4814 8.11172 14.2693 8.42013 13.9609L15.7541 6.62695C16.6327 5.74827 16.6327 4.32365 15.7541 3.44497L15.0911 2.78206ZM12.9698 3.84272C13.2627 3.54982 13.7376 3.54982 14.0305 3.84272L14.6934 4.50563C14.9863 4.79852 14.9863 5.2734 14.6934 5.56629L14.044 6.21573L12.3204 4.49215L12.9698 3.84272ZM11.2597 5.55281L5.6359 11.1766C5.53309 11.2794 5.46238 11.4099 5.43238 11.5522L5.01758 13.5185L6.98394 13.1037C7.1262 13.0737 7.25666 13.003 7.35947 12.9002L12.9833 7.27639L11.2597 5.55281Z" />
  </svg>
);
