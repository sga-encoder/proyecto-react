
import { ColumnConfig } from "../../models/Components/tables/TableComponent";
import { PencilIcon, PlusIcon } from "../../icons";
import { ActionConfig } from "../../models/Components/common/ActionButton";
import { Icon } from "../../components/ui/Icon";
import { FilterFieldConfig } from "../../models/Components/form/composite/FilterSection";
import Stack from "../../components/ui/layout/Stack";
import Text from "../../components/ui/typography/Text";
import ActionButton from "../../components/common/ActionButton";
import { StudentWithAllData } from "../../models/Pages/Management/Users/Student";
import { GradeManagerState } from "../../models/Pages/MyCourses/GradeManagerState";
import { gradeService } from "../../services/MyCourses/GradeService";
import UserAvatar from "../../components/common/UserAvatar";
import CriteriaCountCell from "../../components/common/CriteriaCountCell";

export const entityNameGrade = "Grade";

export const getPagesActionsGrade = (
  handleCreate: () => void,
): ActionConfig[] => [
    {
      name: `Agregar ${entityNameGrade}`,
      icon: <Icon icon={PlusIcon} size={4} />,
      onAction: handleCreate,
      shortcut: "A",
      variant: "primary",
    },
  ];

export const getFilterFieldsGrade = (): FilterFieldConfig[] => [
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


export const getStudentGradeData = (
  student: StudentWithAllData,
  state: GradeManagerState,
  evaluationId: string
) => {
  const studentEnrollment = student.enrollment?.subjects?.find(
    (sub: any) => sub.group_id === state.selectedGroup
  );
  if (!studentEnrollment || !state.detailedRubric) return { score: "-", status: "PENDIENTE", isLocked: false };

  const matchingGrade = state.gradesList.find(
    (g) => gradeService.gradeMatchesEvaluation(g, evaluationId, studentEnrollment.enrollment_id, state.detailedRubric.id)
  );

  if (matchingGrade) {
    return {
      score: matchingGrade.final_score.toFixed(2),
      status: matchingGrade.status === "SENT" ? "ENVIADO" : "BORRADOR",
      isLocked: matchingGrade.is_locked,
    };
  }
  return { score: "-", status: "PENDIENTE", isLocked: false };
};

export const getEvaluationSelectionColumns = (state: GradeManagerState): ColumnConfig[] => [
  { label: "Nombre", key: "name", type: "text" },
  { label: "Descripción", key: "description", type: "text" },
  { 
    label: "Rúbrica Asociada", 
    key: "rubric_id", 
    type: "custom",
    render: (row: any) => {
        const matchedRubric = state.rubrics.find(r => String(r.id) === String(row.rubric_id));
        return (
          <Stack spacing={1}>
            <Text className="font-semibold text-gray-800 dark:text-gray-200">
              {matchedRubric ? matchedRubric.title : "Sin Rúbrica"}
            </Text>
          </Stack>
        );
    }
  },
  {
    label: "Criterios",
    key: "criteria_count",
    type: "custom",
    render: (row: any) => {
        if (!row.rubric_id) return <Text size="xs" color="gray-400">-</Text>;
        return <CriteriaCountCell rubricId={row.rubric_id} />;
    }
  },
  { 
    label: "Peso", 
    key: "weight", 
    type: "custom", 
    render: (row: any) => <span className="font-bold text-gray-700 dark:text-gray-300">{row.weight}%</span>
  },
  { 
    label: "Estado", 
    key: "is_active", 
    type: "status",
    render: (row: any) => ({
      status: row.is_active,
      textLogic: (s: boolean) => s ? "Activo" : "Inactivo",
      statusLogic: (s: boolean) => s ? "success" : "default"
    })
  },
];

export const getStudentColumns = (
  state: GradeManagerState,
  setState: (payload: Partial<GradeManagerState>) => void
): ColumnConfig[] => [
    {
      label: "Estudiante",
      key: "student",
      type: "imgText",
      render: (student: StudentWithAllData) => ({
        text: `${student.profile?.first_name} ${student.profile?.last_name}`,
        subText: `Código: ${student.code} | Doc: ${student.profile?.identification}`,
        imgSrc: <UserAvatar seed={student.email} size={32} />
      })
    },
    {
      label: "Programa Académico",
      key: "career",
      type: "custom" as const,
      render: (student: StudentWithAllData) => (
        <Stack spacing={1}>
          <Text size="sm" className="font-medium text-gray-700 dark:text-gray-300">
            {student.registration?.[0]?.career?.name || "Sin programa"}
          </Text>
          <Text size="xs" className="uppercase font-semibold tracking-wider text-brand-600">
            Status: {student.registration?.[0]?.academic_status || "ACTIVE"}
          </Text>
        </Stack>
      )
    },
    {
      label: "Nota Final",
      key: "score",
      type: "custom" as const,
      render: (student: StudentWithAllData) => {
        const gradeData = getStudentGradeData(student, state, state.selectedEvaluationId);
        return (
          <span className="text-base font-bold text-gray-800 dark:text-gray-100 flex justify-center w-full">
            {gradeData.score}
          </span>
        );
      }
    },
    {
      label: "Estado",
      key: "status",
      type: "custom" as const,
      render: (student: StudentWithAllData) => {
        const gradeData = getStudentGradeData(student, state, state.selectedEvaluationId);
        let badgeBg = "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400";
        if (gradeData.status === "BORRADOR") {
          badgeBg = "bg-warning-50 dark:bg-warning-950/20 text-warning-700 dark:text-warning-300";
        } else if (gradeData.status === "ENVIADO") {
          badgeBg = "bg-success-50 dark:bg-success-950/20 text-success-700 dark:text-success-300";
        }
        return (
          <div className="flex justify-center w-full">
            <span className={`px-3 py-1 rounded-full text-xs font-bold ${badgeBg}`}>
              {gradeData.status}
            </span>
          </div>
        );
      }
    },
    {
      label: "Acción",
      key: "action",
      type: "custom" as const,
      render: (student: StudentWithAllData) => {
        const isSelected = state.selectedStudent?.id === student.id;
        return (
          <div className="flex justify-center w-full">
            <ActionButton
              action={{
                name: "Calificar",
                icon: <Icon icon={PencilIcon} size={4} />,
                variant: isSelected ? "primary" : "outline",
                onAction: () => setState({ selectedStudent: student }),
              }}
              context={{}}
            />
          </div>
        );
      }
    }
  ];

export const getCriteriaColumns = (
  state: GradeManagerState,
  setState: (payload: Partial<GradeManagerState>) => void
): ColumnConfig[] => [
    {
      label: "Criterio",
      key: "name",
      type: "custom" as const,
      render: (criterion: any) => (
        <Stack spacing={1}>
          <Text className="font-bold text-gray-800 dark:text-gray-200">{criterion.name}</Text>
          <Text size="xs" color="gray-400">{criterion.description}</Text>
          <span className="bg-brand-50 text-brand-600 dark:bg-brand-950/20 px-2 py-0.5 rounded-md text-[11px] font-bold w-max">
            Peso: {criterion.weight}%
          </span>
        </Stack>
      )
    },
    {
      label: "Rendimiento / Escala",
      key: "scale",
      type: "inputSelect" as const,
      render: (criterion: any) => {
        const scaleOptions = criterion.scales?.map((scale: any) => ({
          value: scale.id,
          label: scale.name,
          variant: {
            text: scale.name,
            textColor: "color-black",
            num: scale.value != null ? Number(scale.value).toFixed(1) : "0.0",
            numColor: "gray",
            smallText: scale.description,
            smallTextColor: "gray"
          }
        })) || [];

        return {
          value: state.selectedScales[criterion.id] || "",
          onChange: (val: string) => {
            if (!state.gradeIsLocked) {
              setState({ selectedScales: { ...state.selectedScales, [criterion.id]: val } });
            }
          },
          options: scaleOptions,
          placeholder: "Seleccione nivel",
          disabled: state.gradeIsLocked,
        };
      }
    },
    {
      label: "Nota Crit.",
      key: "score",
      type: "custom" as const,
      render: (criterion: any) => {
        const activeScaleId = state.selectedScales[criterion.id];
        const activeScale = criterion.scales?.find((s: any) => s.id === activeScaleId);
        const computedScore = activeScale && activeScale.value != null
          ? (Number(activeScale.value) * (Number(criterion.weight || 0) / 100)).toFixed(2)
          : "0.00";
        return (
          <span className="text-lg font-extrabold text-brand-600 dark:text-brand-400 flex justify-center w-full">
            {computedScore}
          </span>
        );
      }
    },
    {
      label: "Observación",
      key: "comment",
      type: "inputTextArea" as const,
      render: (criterion: any) => ({
        value: state.gradeComments[criterion.id] || "",
        onChange: (val: string) => {
          if (!state.gradeIsLocked) {
            setState({ gradeComments: { ...state.gradeComments, [criterion.id]: val } });
          }
        },
        placeholder: "Añadir comentario...",
        disabled: state.gradeIsLocked,
        rows: 2,
      })
    }
  ];

export const getFormGrade = (): any[] => [
  {
    title: "Datos de la Calificación",
    sections: [
      [
        {
          type: "text",
          name: "score",
          label: "Calificación",
          placeholder: "Ej. 4.5",
        }
      ]
    ]
  }
];
