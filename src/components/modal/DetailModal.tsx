import React from "react";
import { Modal } from "../ui/modal";
import Button from "../ui/button/Button";
import Heading from "../ui/typography/Heading";
import Text from "../ui/typography/Text";
import Box from "../ui/layout/Box";
import Flex from "../ui/layout/Flex";
import Stack from "../ui/layout/Stack";
import Surface from "../ui/layout/Surface";
import UserAvatar from "../common/UserAvatar";
import { MODAL_FOOTER_VARIANTS } from "../ui/utils/variants";

interface DetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: any;
  entityName: string;
  renderItemInfo?: (item: any) => React.ReactNode;
}

const getLabel = (key: string): string => {
  const mapping: Record<string, string> = {
    code: "Código",
    group_code: "Código del Grupo",
    name: "Nombre",
    description: "Descripción",
    credits: "Créditos",
    total_semesters: "Total de Semestres",
    capacity: "Capacidad",
    start_date: "Fecha de Inicio",
    end_date: "Fecha de Finalización",
    is_active: "Estado",
    created_at: "Fecha de Creación",
    updated_at: "Fecha de Actualización",
    admission_period: "Periodo de Ingreso",
    academic_status: "Estado Académico",
    role: "Rol",
    email: "Correo Electrónico",
    specialty: "Especialidad",
    phone: "Teléfono",
    identification: "Identificación",
    subject_id: "ID de Asignatura",
    semester_id: "ID de Semestre",
    teacher_id: "ID de Docente",
    rubric_id: "ID de Rúbrica",
    weight: "Peso (%)",
  };
  return mapping[key] || key.charAt(0).toUpperCase() + key.slice(1).replace(/_/g, " ");
};

const formatValue = (key: string, value: any): string => {
  if (value === null || value === undefined) return "N/A";
  if (typeof value === "boolean") return value ? "Activo" : "Inactivo";
  if (key.includes("date") || key === "created_at" || key === "updated_at") {
    try {
      const date = new Date(value);
      if (!isNaN(date.getTime())) return date.toLocaleDateString();
    } catch (_) {}
  }
  if (key === "weight") return `${value}%`;
  return String(value);
};

export const DetailModal: React.FC<DetailModalProps> = ({
  isOpen,
  onClose,
  item,
  entityName,
  renderItemInfo,
}) => {
  if (!item) return null;

  const isUser = (item.role !== undefined || item.email !== undefined) && item.profile !== undefined;

  const renderContent = () => {
    if (isUser) {
      const profile = item.profile || {};
      const fullName = `${profile.first_name ?? ""} ${profile.last_name ?? ""}`.trim();
      const roleLabel = item.role === "STUDENT" ? "Estudiante" : item.role === "TEACHER" ? "Profesor" : item.role;
      const roleBadgeColor =
        item.role === "STUDENT"
          ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400"
          : "bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-400";

      const fields = [
        { label: "Código de Usuario", value: item.code },
        { label: "Correo Electrónico", value: item.email },
        { label: "Identificación", value: profile.identification },
        { label: "Teléfono", value: profile.phone },
        profile.specialty && { label: "Especialidad", value: profile.specialty, capitalize: true },
        { label: "Estado", value: item.is_active ? "Activo" : "Inactivo" },
      ].filter(Boolean) as { label: string; value: any; capitalize?: boolean }[];

      return (
        <Stack spacing={6} className="w-full">
          <Flex align="center" justify="center" className="flex-col gap-3 py-4">
            <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-brand-500/20 shadow-lg">
              <UserAvatar seed={item.email} />
            </div>
            <div className="text-center">
              <Heading level={3} size="lg" weight="semibold" className="text-gray-900 dark:text-slate-100">
                {fullName || "Usuario sin nombre"}
              </Heading>
              <span className={`inline-block px-3 py-1 mt-2 text-xs font-bold rounded-full ${roleBadgeColor}`}>
                {roleLabel}
              </span>
            </div>
          </Flex>
          <Surface className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-2xl border border-gray-200 dark:border-slate-800/80 bg-gray-50/30 dark:bg-slate-900/30">
            {fields.map((f, idx) => (
              <div key={idx} className="flex flex-col gap-1 border-b border-gray-100/50 dark:border-slate-800/40 pb-2 last:border-b-0">
                <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400 dark:text-slate-500">{f.label}</span>
                <span className={`text-sm font-semibold text-gray-700 dark:text-slate-300 ${f.capitalize ? "capitalize" : ""}`}>
                  {f.value || "N/A"}
                </span>
              </div>
            ))}
          </Surface>
        </Stack>
      );
    }

    const title = item.name || item.title || item.group_code || item.code || "";
    const subtitle = item.code || item.group_code || "";
    const fieldsToExclude = ["id", "created_by", "updated_by", "password", "id_academic", "profile", "is_active", "role", "name", "title"];
    const dynamicFields = Object.keys(item)
      .filter((k) => !fieldsToExclude.includes(k) && typeof item[k] !== "object")
      .map((k) => ({ label: getLabel(k), value: formatValue(k, item[k]) }));
    dynamicFields.push({ label: "Estado", value: item.is_active !== undefined ? (item.is_active ? "Activo" : "Inactivo") : "N/A" });

    return (
      <Stack spacing={5} className="w-full">
        <div className="py-2 border-b border-gray-100 dark:border-slate-800 pb-4">
          <Heading level={3} size="lg" weight="semibold" className="text-gray-900 dark:text-slate-100">{title}</Heading>
          {subtitle && subtitle !== title && (
            <Text variant="muted" className="mt-1 font-mono text-xs">Código: {subtitle}</Text>
          )}
        </div>
        {renderItemInfo && (
          <Surface className="bg-gray-50/50 dark:bg-slate-900/50 p-4 rounded-xl border border-gray-100 dark:border-slate-800/80">
            {renderItemInfo(item)}
          </Surface>
        )}
        <Surface className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-2xl border border-gray-100 dark:border-slate-800/80 bg-gray-50/30 dark:bg-slate-900/30">
          {dynamicFields.map((f, idx) => (
            <div key={idx} className="flex flex-col gap-1 border-b border-gray-100/50 dark:border-slate-800/40 pb-2 last:border-b-0">
              <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400 dark:text-slate-500">{f.label}</span>
              <span className="text-sm font-semibold text-gray-700 dark:text-slate-300">{f.value}</span>
            </div>
          ))}
        </Surface>
      </Stack>
    );
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="md">
      <Box p={6} smP={8} className="overflow-y-auto max-h-[85vh]">
        <Surface w="full" borderBottom pb={4} mb={6} className="flex items-center justify-between border-gray-100 dark:border-slate-800">
          <Heading level={2} size="md" weight="semibold" className="text-gray-900 dark:text-slate-100">
            Ficha de Detalle
          </Heading>
          <span className="text-xs bg-brand-500/10 dark:bg-brand-500/20 text-brand-500 dark:text-brand-400 font-bold px-2 py-0.5 rounded-md">
            {entityName}
          </span>
        </Surface>

        {renderContent()}

        <Flex className={`${MODAL_FOOTER_VARIANTS.container} mt-8 pt-4 border-t border-gray-100 dark:border-slate-800 justify-end`}>
          <Button variant="outline" onClick={onClose} className="w-full sm:w-auto px-6 py-2.5">
            Cerrar
          </Button>
        </Flex>
      </Box>
    </Modal>
  );
};

export default DetailModal;
