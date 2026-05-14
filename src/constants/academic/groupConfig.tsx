import * as Yup from "yup";
import { ColumnConfig } from "../../models/Components/tables/TableComponent";
import { Group } from "../../models/Pages/Academic/Group";
import { PencilIcon, EyeIcon, PlusIcon,  AlertIcon, TrashBinIcon, HorizontaLDots } from "../../icons";
import { ActionConfig } from "../../models/Components/common/ActionButton";
import { Icon } from "../../components/ui/Icon";
import { FilterFieldConfig } from "../../models/Components/form/composite/FilterSection";
import { PageConfig } from "../../models/Components/form/core/FormComponent";
import InfoList from "../../components/ui/InfoList";
import { Teacher } from "../../models/Pages/Management/Users/Teacher";
import { Semester } from "../../models/Pages/Academic/Semester";
import { Subject } from "../../models/Pages/Academic/Subject";
import UserAvatar from "../../components/common/UserAvatar";

export const entityNameGroup = "Grupo";

export const getPagesActionsGroup = (
    handleCreate: () => void,
): ActionConfig[] => [
    {
        name: `Agregar ${entityNameGroup}`,
        icon: <Icon icon={PlusIcon} size={4} />,
        onAction: handleCreate,
        shortcut: "A",
        variant: "primary",
    },
];

export const getFilterFieldsGroup = (): FilterFieldConfig[] => [
    {
        type: "select",
        name: "status",
        dataKey: "is_active",
        label: "Estado",
        options: [
            { value: true, label: "Activo" },
            { value: false, label: "Inactivo" },
        ],
        placeholder: "Todos los estados",
        shortcutKey: "E",
    },
];

export const getColumnsGroup = (semesters: Semester[], subjects: Subject[], teachers: Teacher[]): ColumnConfig[] => [
    { label: "Código", key: "group_code", type: "text" },
    { label: "Nombre", key: "name", type: "text" },
    { label: "Capacidad", key: "capacity", type: "text" },
    { label: "Materia", key: "subject_id", type: "text", 
        render(row) {
            const subject = subjects.find((s) => s.id === row.subject_id);
            return subject ? subject.name : "N/A";
        },
    },
    { label: "Semestre", key: "semester_id", type: "text",
        render(row) {
            const semester = semesters.find((s) => s.id === row.semester_id);
            return semester ? semester.name : "N/A";
        },
    },
    { label: "Docente", key: "teacher_id", type: "imgText",
        render(row) {
            const teacher = teachers.find((t) => t.profile?.id === row.teacher_id);

            return {
              imgSrc: <UserAvatar seed={teacher?.email || ""} />,
              text: teacher ? `${teacher.profile.first_name} ${teacher.profile.last_name}` : "No Asignado"
            };
        },
    },
];

export const getFormGroup = (
    subject: {value: string, label: string}[],
    semester: {value: string, label: string}[]): PageConfig[] => [
    {
        title: "Información del Grupo",
        sections: [
            [
                {
                    name: "group_code",
                    label: "Código del Grupo",
                    type: "text",
                    placeholder: "Ej: G-101",
                    validation: Yup.string().required("El código es requerido"),
                },
                {
                    name: "capacity",
                    label: "Capacidad",
                    type: "number",
                    placeholder: "Ej: 30",
                    validation: Yup.number().positive().required("La capacidad es requerida"),
                },
            ],[
                   {
                    name: "name",
                    label: "Nombre del Grupo",
                    type: "text",
                    placeholder: "Ej: Grupo 01",
                    validation: Yup.string().required("El nombre es requerido"),
                },
            ],[
                {
                    type: "select",
                    name: "subject_id",
                    label: "Asignatura",
                    options: subject,
                    placeholder: "Seleccione una asignatura",
                    validation: Yup.string().required("La asignatura es requerida"),
                },
            ],[
                {
                    type: "select",
                    name: "semester_id",
                    label: "Semestre",
                    options:semester,
                    placeholder: "Seleccione un semestre",
                    validation: Yup.string().required("El semestre es requerido"),
                },

            ]
        ],
    },
];

export const getActionsGroup = (
    handleUpdate: (row: Group) => void,
    handleDelete: (row: Group) => void,
    handleView: (row: Group) => void
): ActionConfig<Group>[] => [
    {
        shortcut: "e",
        icon: <Icon icon={PencilIcon} size={4} />,
        onAction: (row) => handleUpdate(row),
        variant: "primary",
    },
     {
        icon: <Icon icon={HorizontaLDots} size={4} />,
        shortcut: "o",
        actions: [
            {
                name: "Ver",
                shortcut: "v",
                icon: <Icon icon={EyeIcon} size={4} />,
                onAction: (row) => handleView(row),
            },
            {
                name: "Eliminar",
                shortcut: "x",
                icon: <Icon icon={TrashBinIcon} size={4} />,
                onAction: (row) => handleDelete(row),
            }
        ]
    },
];

export const getCrudModalIconGroup = () => (
    <Icon icon={AlertIcon} size={10} color="warning"/>
);

export const getRenderItemInfoGroup = (item: Group, semesters: Semester[], subjects: Subject[], teachers: Teacher[]) => {
    
    const teacher = teachers.find((t) => t.profile?.id === item?.teacher_id);
    const subject = subjects.find((s) => s.id === item?.subject_id);
    const semester = semesters.find((s) => s.id === item?.semester_id);

    return (<InfoList items={[
        { label: "Nombre", value: item?.name },
        { label: "Código", value: item?.group_code },
        { label: "Capacidad", value: item?.capacity },
        { label: "Materia", value: subject?.name },
        { label: "Semestre", value: semester?.name },
        { label: "Docente", value: teacher ? teacher.profile?.first_name + " " + teacher.profile?.last_name : "no asiganado"}
    ]} />)
};
