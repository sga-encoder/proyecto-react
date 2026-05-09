/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMemo } from "react";
import FormComponent from "../core/FormComponent";
import { CreateUpdateUserFormProps } from "../../../models/Components/form/management/CreateUpdateUserForm";
import { getformUpdateCreateUser } from "../../../constants/management/userConfig";

const CreateUpdateUserForm: React.FC<CreateUpdateUserFormProps> = ({ data, onSuccess, onCancel, onSave }) => {
  const isUpdate = !!data;

  const initialValues = useMemo(() => {
    if (!data) return null;
    return {
      ...data,
      firstName: data.profile?.first_name || "",
      lastName: data.profile?.last_name || "",
      identification: data.profile?.identification || "",
      phone: data.phone || "",
      role: data.role || "STUDENT",
    };
  }, [data]);

  const formPages = useMemo(() => getformUpdateCreateUser(isUpdate), [isUpdate]);

  const handleSubmit = async (values: any) => {
    if (onSave) {
      await onSave(values);
      onSuccess?.();
    }
  };

  return (
    <FormComponent
      title={isUpdate ? "Actualizar Usuario" : "Crear Nuevo Usuario"}
      pages={formPages}
      initialValues={initialValues}
      onSubmit={handleSubmit}
      onCancel={onCancel}
    />
  );
};

export default CreateUpdateUserForm;
