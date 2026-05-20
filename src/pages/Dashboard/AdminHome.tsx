import React, { useState, useEffect, useMemo } from "react";
import PageMeta from "../../components/common/PageMeta";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import Box from "../../components/ui/layout/Box";
import Stack from "../../components/ui/layout/Stack";
import Flex from "../../components/ui/layout/Flex";
import Surface from "../../components/ui/layout/Surface";
import Heading from "../../components/ui/typography/Heading";
import Text from "../../components/ui/typography/Text";
import { useAuth } from "../../hooks/useAuth";
import { userService } from "../../services/Management/Users/userService";
import { careerService } from "../../services/Academic/CareerService";
import { groupService } from "../../services/Academic/GroupService";
import { evaluationService } from "../../services/Evaluation/EvaluationService";
import { StatCardAdminProps, QuickLinkProps } from "../../models/Pages/Dashboard/DashboardComponents";

// ── Local Sub-components ────────────────────────────────────────────────────

const StatCard: React.FC<StatCardAdminProps> = ({ label, value, icon, gradient, description }) => (
  <Surface variant="card" className="p-5 flex-1 min-w-[180px] relative overflow-hidden">
    <Box className={`absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-10 ${gradient}`} />
    <Stack spacing={1} className="relative z-10">
      <Text size="xs" color="gray-500" weight="medium" className="uppercase tracking-wider">
        {label}
      </Text>
      <Flex align="center" gap={3}>
        <Box className="text-2xl">{icon}</Box>
        <Heading level={3} className="text-3xl font-bold text-gray-800 dark:text-white">
          {value}
        </Heading>
      </Flex>
      {description && <Text size="xs" color="gray-400">{description}</Text>}
    </Stack>
  </Surface>
);

const QuickLink: React.FC<QuickLinkProps> = ({
  title,
  description,
  icon,
  href,
  badge,
  badgeColor = "bg-brand-100 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400",
}) => (
  <a
    href={href}
    className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 dark:bg-white/[0.03] hover:bg-gray-100 dark:hover:bg-white/[0.06] border border-transparent hover:border-gray-200 dark:hover:border-white/10 transition-all duration-200 group"
    style={{ textDecoration: "none" }}
  >
    <Box className="text-2xl shrink-0">{icon}</Box>
    <Stack spacing={0} className="flex-1 min-w-0">
      <Text weight="semibold" className="text-gray-800 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
        {title}
      </Text>
      <Text size="xs" color="gray-500" className="truncate">{description}</Text>
    </Stack>
    {badge !== undefined && (
      <Box className={`text-xs font-bold px-2.5 py-1 rounded-full shrink-0 ${badgeColor}`}>
        {badge}
      </Box>
    )}
  </a>
);

// ── Page ────────────────────────────────────────────────────────────────────

export default function AdminHome() {
  const { user } = useAuth();
  const [users, setUsers] = useState<any[]>([]);
  const [careers, setCareers] = useState<any[]>([]);
  const [groups, setGroups] = useState<any[]>([]);
  const [evaluations, setEvaluations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const firstName = (user as any)?.profile?.first_name || user?.email?.split("@")[0] || "Administrador";

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [u, c, g, e] = await Promise.all([
          userService.get(),
          careerService.get(),
          groupService.get(),
          evaluationService.get(),
        ]);
        setUsers(u);
        setCareers(c);
        setGroups(g);
        setEvaluations(e);
      } catch (err) {
        console.error("Error cargando datos del dashboard admin:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  const stats = useMemo(() => {
    const totalStudents = users.filter((u) => u.role === "STUDENT").length;
    const totalTeachers = users.filter((u) => u.role === "TEACHER").length;
    const activeUsers = users.filter((u) => u.is_active).length;
    const inactiveUsers = users.filter((u) => !u.is_active).length;
    return {
      totalStudents,
      totalTeachers,
      activeUsers,
      inactiveUsers,
      totalCareers: careers.length,
      totalGroups: groups.length,
      totalEvaluations: evaluations.length,
    };
  }, [users, careers, groups, evaluations]);

  const usersByRole = useMemo(() => {
    const counts: Record<string, number> = {};
    users.forEach((u) => { counts[u.role] = (counts[u.role] || 0) + 1; });
    return counts;
  }, [users]);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Buenos días" : hour < 18 ? "Buenas tardes" : "Buenas noches";

  return (
    <Box>
      <PageMeta title="Inicio — Administrador" description="Panel principal del administrador" />
      <PageBreadcrumb pageTitle="Inicio" />

      <Stack spacing={6}>
        {/* Welcome Banner */}
        <Box
          className="relative overflow-hidden rounded-2xl p-8"
          style={{ background: "linear-gradient(135deg, #0ea5e9 0%, #6366f1 55%, #8b5cf6 100%)" }}
        >
          <Box className="absolute -top-12 -right-12 w-56 h-56 rounded-full opacity-10" style={{ background: "rgba(255,255,255,0.5)" }} />
          <Box className="absolute -bottom-10 left-1/3 w-40 h-40 rounded-full opacity-10" style={{ background: "rgba(255,255,255,0.3)" }} />

          <Flex align="center" justify="between" wrap gap={4} className="relative z-10">
            <Stack spacing={1}>
              <Text className="text-sky-200 text-sm font-medium uppercase tracking-widest">Panel Administrativo</Text>
              <Heading level={2} className="text-white text-3xl font-bold">{greeting}, {firstName} 🛡️</Heading>
              <Text className="text-sky-100 text-base mt-1">Resumen del estado general del sistema académico.</Text>
            </Stack>
            {!loading && (
              <Box className="bg-white/10 backdrop-blur rounded-xl px-5 py-3 text-white text-center">
                <Text className="text-sky-100 text-xs uppercase tracking-wider mb-1">Usuarios Totales</Text>
                <Heading level={2} className="text-white text-4xl font-black">{users.length}</Heading>
              </Box>
            )}
          </Flex>
        </Box>

        {/* Stats Grid */}
        {loading ? (
          <Surface variant="card" className="p-6 flex justify-center">
            <Text color="gray-500">Cargando estadísticas...</Text>
          </Surface>
        ) : (
          <Flex gap={4} wrap>
            <StatCard label="Estudiantes" value={stats.totalStudents} icon="🎓" gradient="bg-blue-500" />
            <StatCard label="Docentes" value={stats.totalTeachers} icon="👨‍🏫" gradient="bg-violet-500" />
            <StatCard label="Carreras" value={stats.totalCareers} icon="🏛️" gradient="bg-indigo-500" />
            <StatCard label="Grupos" value={stats.totalGroups} icon="👥" gradient="bg-sky-500" />
            <StatCard label="Evaluaciones" value={stats.totalEvaluations} icon="📝" gradient="bg-purple-500" />
            <StatCard label="Usuarios Activos" value={stats.activeUsers} icon="✅" gradient="bg-emerald-500" description={`${stats.inactiveUsers} inactivos`} />
          </Flex>
        )}

        {/* Two-column lower section */}
        <Flex gap={6} wrap className="items-start">
          {/* Module Access */}
          <Surface variant="card" className="p-6 flex-1 min-w-[280px]">
            <Stack spacing={4}>
              <Stack spacing={0}>
                <Heading level={4} className="text-gray-800 dark:text-white font-semibold">Módulos de Gestión</Heading>
                <Text size="sm" color="gray-500">Accede rápidamente a las secciones clave</Text>
              </Stack>
              <Stack spacing={2}>
                <QuickLink href="/management/approval" icon="✅" title="Aprobación de Usuarios" description="Aprueba nuevas solicitudes de acceso" badgeColor="bg-amber-100 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400" />
                <QuickLink href="/management/users" icon="👤" title="Usuarios" description="Gestiona cuentas, roles y accesos" badge={users.length} badgeColor="bg-sky-100 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400" />
                <QuickLink href="/management/registration-students" icon="📋" title="Matricular Estudiantes" description="Registra nuevos estudiantes al sistema" badge={stats.totalStudents} badgeColor="bg-blue-100 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400" />
                <QuickLink href="/management/enrollments" icon="📌" title="Inscripciones" description="Administra inscripciones a asignaturas" />
                <QuickLink href="/management/teacher-assignments" icon="🔗" title="Asignación Docente" description="Asigna docentes a grupos" badge={stats.totalTeachers} badgeColor="bg-violet-100 dark:bg-violet-950/40 text-violet-600 dark:text-violet-400" />
              </Stack>
            </Stack>
          </Surface>

          {/* Academic modules */}
          <Surface variant="card" className="p-6 flex-1 min-w-[280px]">
            <Stack spacing={4}>
              <Stack spacing={0}>
                <Heading level={4} className="text-gray-800 dark:text-white font-semibold">Módulos Académicos</Heading>
                <Text size="sm" color="gray-500">Configura la estructura académica</Text>
              </Stack>
              <Stack spacing={2}>
                <QuickLink href="/academic/careers" icon="🏛️" title="Carreras" description="Administra programas académicos" badge={careers.length} badgeColor="bg-indigo-100 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400" />
                <QuickLink href="/academic/semesters" icon="📅" title="Semestres" description="Configura periodos académicos" />
                <QuickLink href="/academic/study-plans" icon="📚" title="Planes de Estudio" description="Gestiona planes curriculares" />
                <QuickLink href="/academic/subjects" icon="🔬" title="Asignaturas" description="Administra materias y contenidos" />
                <QuickLink href="/academic/groups" icon="👥" title="Grupos" description="Gestiona grupos y asignaciones" badge={groups.length} badgeColor="bg-sky-100 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400" />
              </Stack>
            </Stack>
          </Surface>
        </Flex>

        {/* User distribution */}
        {!loading && Object.keys(usersByRole).length > 0 && (
          <Surface variant="card" className="p-6">
            <Stack spacing={4}>
              <Stack spacing={0}>
                <Heading level={4} className="text-gray-800 dark:text-white font-semibold">Distribución de Usuarios</Heading>
                <Text size="sm" color="gray-500">Desglose por rol en el sistema</Text>
              </Stack>
              <Flex gap={4} wrap>
                {Object.entries(usersByRole).map(([role, count]) => {
                  const total = users.length || 1;
                  const pct = Math.round((count / total) * 100);
                  const colorMap: Record<string, { bar: string; bg: string; text: string }> = {
                    ADMIN:   { bar: "bg-violet-500", bg: "bg-violet-100 dark:bg-violet-950/30", text: "text-violet-600 dark:text-violet-400" },
                    TEACHER: { bar: "bg-indigo-500", bg: "bg-indigo-100 dark:bg-indigo-950/30", text: "text-indigo-600 dark:text-indigo-400" },
                    STUDENT: { bar: "bg-sky-500",    bg: "bg-sky-100 dark:bg-sky-950/30",       text: "text-sky-600 dark:text-sky-400"    },
                  };
                  const colors = colorMap[role] || { bar: "bg-gray-500", bg: "bg-gray-100 dark:bg-gray-800", text: "text-gray-600" };
                  return (
                    <Box key={role} className={`flex-1 min-w-[160px] p-4 rounded-xl ${colors.bg}`}>
                      <Flex justify="between" align="center" className="mb-2">
                        <Text size="sm" weight="semibold" className={colors.text}>{role}</Text>
                        <Text size="sm" weight="bold" className={colors.text}>{count}</Text>
                      </Flex>
                      <Box className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <Box className={`${colors.bar} h-2 rounded-full transition-all duration-500`} style={{ width: `${pct}%` }} />
                      </Box>
                      <Text size="xs" color="gray-400" className="mt-1 text-right">{pct}% del total</Text>
                    </Box>
                  );
                })}
              </Flex>
            </Stack>
          </Surface>
        )}
      </Stack>
    </Box>
  );
}
