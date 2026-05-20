import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { detailDataService } from "../../services/Detail/DetailDataService";
import {
  StudentDetailResult,
  TeacherDetailResult,
  CareerDetailResult,
  SemesterDetailResult,
  SubjectDetailResult,
  GroupDetailResult,
  EvaluationDetailResult,
  RegistrationDetailResult,
} from "../../models/Pages/Detail/DetailResults";

import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import Button from "../../components/ui/button/Button";
import Heading from "../../components/ui/typography/Heading";
import Text from "../../components/ui/typography/Text";
import Box from "../../components/ui/layout/Box";
import Flex from "../../components/ui/layout/Flex";
import Surface from "../../components/ui/layout/Surface";
import UserAvatar from "../../components/common/UserAvatar";
import { ArrowRightIcon } from "../../icons";

// ─── Helpers ──────────────────────────────────────────────────────────────────

const FieldCard: React.FC<{ label: string; value: string; mono?: boolean }> = ({ label, value, mono }) => (
  <div className="flex flex-col gap-1.5 pb-4 border-b border-gray-100 dark:border-slate-800/60 last:border-b-0 last:pb-0">
    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-slate-500">{label}</span>
    <span className={`text-sm font-semibold text-gray-800 dark:text-slate-200 ${mono ? "font-mono" : ""}`}>{value || "N/A"}</span>
  </div>
);

const SectionCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <Surface variant="card" className="rounded-2xl border border-gray-100 dark:border-slate-800/80 shadow-sm p-5 sm:p-6">
    <Text className="text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-slate-500 block mb-4">{title}</Text>
    {children}
  </Surface>
);

const StatusBadge: React.FC<{ isActive: boolean }> = ({ isActive }) => (
  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${isActive ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400" : "bg-red-100 text-red-700 dark:bg-red-950/50 dark:text-red-400"}`}>
    <span className={`w-1.5 h-1.5 rounded-full ${isActive ? "bg-emerald-500" : "bg-red-500"}`} />
    {isActive ? "Activo" : "Inactivo"}
  </span>
);

const EntityBadge: React.FC<{ label: string }> = ({ label }) => (
  <span className="inline-block px-3 py-1 rounded-lg text-xs font-bold bg-brand-500/10 text-brand-600 dark:text-brand-400">{label}</span>
);

const formatDate = (v: string) => {
  try { return new Date(v).toLocaleDateString("es-CO", { year: "numeric", month: "long", day: "numeric" }); }
  catch { return v; }
};

const AcademicStatusBadge: React.FC<{ status: string }> = ({ status }) => {
  const map: Record<string, string> = {
    ACTIVE: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400",
    INACTIVE: "bg-gray-100 text-gray-600 dark:bg-slate-800/50 dark:text-slate-400",
    GRADUATED: "bg-blue-100 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400",
  };
  const label: Record<string, string> = { ACTIVE: "Activo", INACTIVE: "Inactivo", GRADUATED: "Graduado" };
  return (
    <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold ${map[status] || map.INACTIVE}`}>
      {label[status] || status}
    </span>
  );
};

const SimpleTable: React.FC<{ headers: string[]; rows: React.ReactNode[][] }> = ({ headers, rows }) => (
  <div className="overflow-x-auto">
    <table className="w-full text-sm">
      <thead>
        <tr className="border-b border-gray-100 dark:border-slate-800">
          {headers.map((h, i) => (
            <th key={i} className="text-left pb-2 text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-slate-500 pr-4">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} className="border-b border-gray-50 dark:border-slate-800/40 last:border-0">
            {row.map((cell, j) => (
              <td key={j} className="py-2.5 pr-4 text-gray-700 dark:text-slate-300 font-medium">{cell}</td>
            ))}
          </tr>
        ))}
        {rows.length === 0 && (
          <tr><td colSpan={headers.length} className="py-4 text-center text-gray-400 dark:text-slate-500 text-sm">Sin registros</td></tr>
        )}
      </tbody>
    </table>
  </div>
);

// ─── Loaders por tipo ─────────────────────────────────────────────────────────

type LoaderFn = (id: string) => Promise<any>;

const LOADERS: Record<string, LoaderFn> = {
  users:                   (id) => detailDataService.getStudentDetail(id),
  careers:                 (id) => detailDataService.getCareerDetail(id),
  semesters:               (id) => detailDataService.getSemesterDetail(id),
  groups:                  (id) => detailDataService.getGroupDetail(id),
  subjects:                (id) => detailDataService.getSubjectDetail(id),
  evaluations:             (id) => detailDataService.getEvaluationDetail(id),
  "registration-students": (id) => detailDataService.getRegistrationDetail(id),
};

const ENTITY_LABEL: Record<string, string> = {
  users: "Usuario", careers: "Carrera", semesters: "Semestre",
  groups: "Grupo", subjects: "Asignatura", evaluations: "Evaluación",
  "registration-students": "Matrícula",
};

// ─── Section renderers ────────────────────────────────────────────────────────

const UserSection: React.FC<{ data: StudentDetailResult | TeacherDetailResult }> = ({ data }) => {
  const { user } = data;
  const profile = (user as any).profile;
  const fullName = profile ? `${profile.first_name ?? ""} ${profile.last_name ?? ""}`.trim() : "Administrador del Sistema";
  const isStudent = user.role === "STUDENT";
  const isAdmin = user.role === "ADMIN";
  const roleBadge = isStudent
    ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400"
    : isAdmin
    ? "bg-indigo-100 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-400"
    : "bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400";

  const studentData = isStudent ? (data as StudentDetailResult) : null;
  const teacherData = user.role === "TEACHER" ? (data as TeacherDetailResult) : null;

  return (
    <div className="space-y-4">
      {/* Hero */}
      <Surface variant="card" className="rounded-3xl overflow-hidden border border-gray-100 dark:border-slate-800/80 shadow-sm">
        <div className={`h-20 w-full ${isStudent ? "bg-gradient-to-r from-emerald-500/10 to-teal-400/5 dark:from-emerald-500/20" : "bg-gradient-to-r from-amber-500/10 to-orange-400/5 dark:from-amber-500/20"}`} />
        <div className="px-6 sm:px-8 pb-6">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-10 mb-5">
            <div className="w-20 h-20 rounded-2xl overflow-hidden border-4 border-white dark:border-slate-900 shadow-lg flex-shrink-0">
              <UserAvatar seed={user.email} />
            </div>
            <div className="pb-1">
              <Heading level={1} size="xl" weight="bold" className="text-gray-900 dark:text-slate-100">{fullName || "Sin nombre"}</Heading>
              <Flex align="center" className="gap-2 mt-1.5 flex-wrap">
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${roleBadge}`}>
                  {isStudent ? "👨‍🎓 Estudiante" : isAdmin ? "🛡️ Administrador" : "👨‍🏫 Profesor"}
                </span>
                <StatusBadge isActive={user.is_active} />
              </Flex>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
            <FieldCard label="Código" value={user.code} mono />
            <FieldCard label="Correo Electrónico" value={user.email} />
            <FieldCard label="Identificación" value={profile?.identification} />
            {profile?.phone && <FieldCard label="Teléfono" value={profile.phone} />}
            {profile?.specialty && <FieldCard label="Especialidad" value={profile.specialty} />}
          </div>
        </div>
      </Surface>

      {/* Registros de matrícula (estudiante) */}
      {studentData && studentData.registrations.length > 0 && (
        <SectionCard title={`Carreras Matriculadas (${studentData.registrations.length})`}>
          <SimpleTable
            headers={["Carrera", "Estado", "Periodo de Ingreso"]}
            rows={studentData.registrations.map(r => [
              r.career?.name ?? "—",
              <AcademicStatusBadge status={r.academic_status} />,
              r.admission_period,
            ])}
          />
        </SectionCard>
      )}

      {/* Inscripciones (estudiante) */}
      {studentData && (
        <SectionCard title={`Asignaturas Inscritas (${studentData.enrollments.length}) · ${studentData.total_credits} créditos`}>
          <SimpleTable
            headers={["Asignatura", "Código", "Grupo", "Créditos"]}
            rows={studentData.enrollments.map(e => [
              e.subject_name, e.subject_code, e.group_code, String(e.credits),
            ])}
          />
        </SectionCard>
      )}

      {/* Grupos asignados (profesor) */}
      {teacherData && (
        <SectionCard title={`Grupos Asignados (${teacherData.groups.length})`}>
          <SimpleTable
            headers={["Grupo", "Asignatura", "Semestre", "Capacidad", "Inscritos"]}
            rows={teacherData.groups.map(g => [
              g.group_code, g.subject_name, g.semester_name, String(g.capacity), String(g.enrolled_count),
            ])}
          />
        </SectionCard>
      )}
    </div>
  );
};

const CareerSection: React.FC<{ data: CareerDetailResult }> = ({ data }) => (
  <div className="space-y-4">
    <Surface variant="card" className="rounded-3xl border border-gray-100 dark:border-slate-800/80 shadow-sm p-6 sm:p-8">
      <Flex align="start" justify="between" className="mb-5 gap-3">
        <div>
          <EntityBadge label="Carrera" />
          <Heading level={1} size="xl" weight="bold" className="text-gray-900 dark:text-slate-100 mt-3">{data.career.name}</Heading>
          <Text variant="muted" className="font-mono text-xs mt-1">{data.career.code}</Text>
        </div>
        <StatusBadge isActive={data.career.is_active} />
      </Flex>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
        {data.career.description && <FieldCard label="Descripción" value={data.career.description} />}
        {(data.career as any).total_semesters && <FieldCard label="Total de Semestres" value={String((data.career as any).total_semesters)} />}
      </div>
    </Surface>
    <SectionCard title={`Estudiantes Matriculados (${data.registered_students.length})`}>
      <SimpleTable
        headers={["Nombre", "Estado Académico", "Periodo de Ingreso"]}
        rows={data.registered_students.map(s => [
          s.full_name,
          <AcademicStatusBadge status={s.academic_status} />,
          s.admission_period,
        ])}
      />
    </SectionCard>
  </div>
);

const SemesterSection: React.FC<{ data: SemesterDetailResult }> = ({ data }) => (
  <div className="space-y-4">
    <Surface variant="card" className="rounded-3xl border border-gray-100 dark:border-slate-800/80 shadow-sm p-6 sm:p-8">
      <Flex align="start" justify="between" className="mb-5 gap-3">
        <div>
          <EntityBadge label="Semestre" />
          <Heading level={1} size="xl" weight="bold" className="text-gray-900 dark:text-slate-100 mt-3">{data.semester.name}</Heading>
          <Text variant="muted" className="font-mono text-xs mt-1">{data.semester.code}</Text>
        </div>
        <StatusBadge isActive={data.semester.is_active} />
      </Flex>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
        <FieldCard label="Fecha de Inicio" value={formatDate(data.semester.start_date)} />
        <FieldCard label="Fecha de Finalización" value={formatDate(data.semester.end_date)} />
      </div>
    </Surface>
    <SectionCard title={`Grupos en este Semestre (${data.groups.length})`}>
      <SimpleTable
        headers={["Grupo", "Asignatura", "Docente", "Capacidad", "Inscritos"]}
        rows={data.groups.map(g => [g.group_code, g.subject_name, g.teacher_name, String(g.capacity), String(g.enrolled_count)])}
      />
    </SectionCard>
  </div>
);

const SubjectSection: React.FC<{ data: SubjectDetailResult }> = ({ data }) => (
  <div className="space-y-4">
    <Surface variant="card" className="rounded-3xl border border-gray-100 dark:border-slate-800/80 shadow-sm p-6 sm:p-8">
      <Flex align="start" justify="between" className="mb-5 gap-3">
        <div>
          <EntityBadge label="Asignatura" />
          <Heading level={1} size="xl" weight="bold" className="text-gray-900 dark:text-slate-100 mt-3">{data.subject.name}</Heading>
          <Text variant="muted" className="font-mono text-xs mt-1">{data.subject.code}</Text>
        </div>
        <StatusBadge isActive={(data.subject as any).is_active ?? true} />
      </Flex>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
        <FieldCard label="Créditos" value={String(data.subject.credits)} />
        {data.subject.description && <FieldCard label="Descripción" value={data.subject.description} />}
      </div>
    </Surface>
    <SectionCard title={`Grupos que Imparten esta Asignatura (${data.groups.length})`}>
      <SimpleTable
        headers={["Grupo", "Semestre", "Docente", "Capacidad"]}
        rows={data.groups.map(g => [g.group_code, g.semester_name, g.teacher_name, String(g.capacity)])}
      />
    </SectionCard>
  </div>
);

const GroupSection: React.FC<{ data: GroupDetailResult }> = ({ data }) => (
  <div className="space-y-4">
    <Surface variant="card" className="rounded-3xl border border-gray-100 dark:border-slate-800/80 shadow-sm p-6 sm:p-8">
      <div className="mb-5">
        <EntityBadge label="Grupo" />
        <Heading level={1} size="xl" weight="bold" className="text-gray-900 dark:text-slate-100 mt-3">{data.group.group_code}</Heading>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
        <FieldCard label="Asignatura" value={data.subject?.name ?? "—"} />
        <FieldCard label="Código Asignatura" value={data.subject?.code ?? "—"} mono />
        <FieldCard label="Créditos" value={String(data.subject?.credits ?? "—")} />
        <FieldCard label="Semestre" value={data.semester?.name ?? "—"} />
        <FieldCard label="Docente" value={data.teacher?.full_name ?? "Sin asignar"} />
        <FieldCard label="Correo Docente" value={data.teacher?.email ?? "—"} />
        <FieldCard label="Capacidad" value={String(data.group.capacity)} />
        <FieldCard label="Inscritos" value={String(data.enrolled_students.length)} />
      </div>
    </Surface>
    <SectionCard title={`Estudiantes Inscritos (${data.enrolled_students.length})`}>
      <SimpleTable
        headers={["Nombre", "Código"]}
        rows={data.enrolled_students.map(s => [s.full_name, s.code])}
      />
    </SectionCard>
  </div>
);

const EvaluationSection: React.FC<{ data: EvaluationDetailResult }> = ({ data }) => (
  <div className="space-y-4">
    <Surface variant="card" className="rounded-3xl border border-gray-100 dark:border-slate-800/80 shadow-sm p-6 sm:p-8">
      <Flex align="start" justify="between" className="mb-5 gap-3">
        <div>
          <EntityBadge label="Evaluación" />
          <Heading level={1} size="xl" weight="bold" className="text-gray-900 dark:text-slate-100 mt-3">{(data.evaluation as any).name || "Evaluación"}</Heading>
        </div>
        <StatusBadge isActive={(data.evaluation as any).is_active ?? true} />
      </Flex>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
        <FieldCard label="Peso" value={`${(data.evaluation as any).weight ?? 0}%`} />
        <FieldCard label="Rúbrica" value={data.rubric?.title ?? "Sin rúbrica"} />
        <FieldCard label="Asignatura" value={data.subject?.name ?? "—"} />
        <FieldCard label="Semestre" value={data.semester?.name ?? "—"} />
        <FieldCard label="Grupo" value={data.group?.group_code ?? "—"} />
      </div>
    </Surface>
    {data.criteria.length > 0 && (
      <SectionCard title={`Criterios de la Rúbrica (${data.criteria.length})`}>
        <SimpleTable
          headers={["Criterio", "Descripción", "Peso"]}
          rows={data.criteria.map(c => [c.name, c.description || "—", `${c.weight}%`])}
        />
      </SectionCard>
    )}
  </div>
);

const RegistrationSection: React.FC<{ data: RegistrationDetailResult }> = ({ data }) => (
  <div className="space-y-4">
    <Surface variant="card" className="rounded-3xl border border-gray-100 dark:border-slate-800/80 shadow-sm p-6 sm:p-8">
      <Flex align="start" justify="between" className="mb-5 gap-3">
        <div>
          <EntityBadge label="Matrícula" />
          <Heading level={1} size="xl" weight="bold" className="text-gray-900 dark:text-slate-100 mt-3">
            {data.student?.full_name ?? "Estudiante"}
          </Heading>
          {data.student && <Text variant="muted" className="font-mono text-xs mt-1">{data.student.code} · {data.student.email}</Text>}
        </div>
        <AcademicStatusBadge status={data.registration.academic_status} />
      </Flex>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
        <FieldCard label="Carrera" value={data.career?.name ?? "—"} />
        <FieldCard label="Código Carrera" value={data.career?.code ?? "—"} mono />
        <FieldCard label="Periodo de Ingreso" value={data.registration.admission_period} />
        <FieldCard label="Estado en Sistema" value={data.registration.is_active ? "Activo" : "Inactivo"} />
        <FieldCard label="Fecha de Creación" value={formatDate(data.registration.created_at)} />
      </div>
    </Surface>
  </div>
);

// ─── Main component ───────────────────────────────────────────────────────────

export default function DetailPage() {
  const { entity, id } = useParams<{ entity: string; id: string }>();
  const navigate = useNavigate();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      if (!entity || !id) return;
      setLoading(true);
      setError(null);
      try {
        const loader = LOADERS[entity];
        if (!loader) throw new Error(`Entidad '${entity}' no está soportada.`);

        // Para usuarios, intentar primero como estudiante; si no tiene registros, es profesor
        let result = await loader(id);

        // Si es usuario y los datos sugieren que es profesor (tiene profile.specialty o sin registrations)
        if (entity === "users" && result) {
          const role = result.user?.role;
          if (role === "TEACHER") {
            result = await detailDataService.getTeacherDetail(id);
          }
        }

        if (!result) throw new Error("El registro solicitado no existe o no pudo cargarse.");
        setData(result);
      } catch (err: any) {
        setError(err.message || "Error al cargar la información.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [entity, id]);

  const entityLabel = ENTITY_LABEL[entity ?? ""] ?? "Detalle";

  if (loading) {
    return (
      <Box className="min-h-[60vh] flex items-center justify-center">
        <Flex align="center" className="flex-col gap-4">
          <div className="w-12 h-12 rounded-full border-4 border-t-brand-500 border-brand-500/20 animate-spin" />
          <Text variant="muted" className="text-sm">Cargando ficha de {entityLabel}…</Text>
        </Flex>
      </Box>
    );
  }

  if (error || !data) {
    return (
      <Box p={6}>
        <PageMeta title="Error — Detalle" description="Error al cargar el detalle" />
        <div className="max-w-xl mx-auto mt-10 p-8 rounded-2xl border border-red-200 dark:border-red-900/40 bg-red-50/60 dark:bg-red-950/10 text-center">
          <Heading level={2} size="lg" weight="bold" className="text-red-600 dark:text-red-400 mb-2">No se pudo cargar el registro</Heading>
          <Text className="text-red-700/80 dark:text-red-300/80 mb-6 text-sm">{error}</Text>
          <Button variant="primary" onClick={() => navigate(-1)}>← Volver</Button>
        </div>
      </Box>
    );
  }

  const renderSection = () => {
    switch (entity) {
      case "users":
        return <UserSection data={data} />;
      case "careers":
        return <CareerSection data={data} />;
      case "semesters":
        return <SemesterSection data={data} />;
      case "subjects":
        return <SubjectSection data={data} />;
      case "groups":
        return <GroupSection data={data} />;
      case "evaluations":
        return <EvaluationSection data={data} />;
      case "registration-students":
        return <RegistrationSection data={data} />;
      default:
        return <Text>Entidad no soportada.</Text>;
    }
  };

  return (
    <Box className="space-y-5">
      <PageMeta title={`Ficha — ${entityLabel}`} description={`Vista de detalle de ${entityLabel}`} />
      <Flex align="center" justify="between" className="flex-col sm:flex-row gap-3">
        <PageBreadcrumb pageTitle={`Detalle de ${entityLabel}`} />
        <Button variant="outline" onClick={() => navigate(-1)} className="flex items-center gap-2 self-start sm:self-auto">
          <ArrowRightIcon className="w-3.5 h-3.5 rotate-180" />
          Volver
        </Button>
      </Flex>
      <div className="max-w-4xl mx-auto">
        {renderSection()}
      </div>
    </Box>
  );
}
