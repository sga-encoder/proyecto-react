/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMemo, useState, useEffect } from "react";
import FormComponent from "../core/FormComponent";
import { Subject } from "../../../models/Pages/Academic/Subject";
import { subjectService } from "../../../services/Academic/SubjectService";
import { CreateUpdateUserFormProps } from "../../../models/Components/form/management/CreateUpdateUserForm";
import { getformUpdateCreateUser } from "../../../constants/management/userConfig";
import { userService } from "../../../services/Management/Users/userService";

const ROLE_CODE_PREFIX: Record<string, string> = {
  STUDENT: "STU",
  TEACHER: "TCH",
  ADMIN: "ADM",
};

const generateCodeCandidate = (role: string) => {
  const prefix = ROLE_CODE_PREFIX[role] || "USR";
  const suffix = String(Math.floor(Math.random() * 1000)).padStart(3, "0");
  return `${prefix}-${suffix}`;
};

const CreateUpdateUserForm: React.FC<CreateUpdateUserFormProps> = ({ data, onSuccess, onCancel, onSave }) => {
    const [subjects, setSubjects] = useState<Subject[]>([]);
  const isUpdate = !!data;

  useEffect(() => {
    // Cargar asignaturas para el selector de Especialidad
    subjectService.get().then(setSubjects).catch((e) => console.error('❌ Error al cargar asignaturas', e));
  }, []);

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

    const formPages = useMemo(() => getformUpdateCreateUser(isUpdate, subjects), [isUpdate, subjects]);

  const handleSubmit = async (values: any) => {
    if (onSave) {
      if (!isUpdate) {
        const existingUsers = await userService.get();
        const existingCodes = new Set(existingUsers.map((user) => user.code));

        let generatedCode = values.code;
        let attempts = 0;

        while ((!generatedCode || existingCodes.has(generatedCode)) && attempts < 1000) {
          generatedCode = generateCodeCandidate(values.role);
          attempts += 1;
        }

        if (!generatedCode || existingCodes.has(generatedCode)) {
          throw new Error("No fue posible generar un código único para el usuario");
        }

        values.code = generatedCode;
      }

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
