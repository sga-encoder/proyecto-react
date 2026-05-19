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
import { groupService } from "../../services/Academic/GroupService";
import { evaluationService } from "../../services/Evaluation/EvaluationService";
import { enrollmentsService } from "../../services/Management/EnrollmentsService";
import { gradeService } from "../../services/MyCourses/GradeService";
import { StatCardProps, QuickLinkProps } from "../../models/Pages/Dashboard/DashboardComponents";

// ── Local Sub-components ────────────────────────────────────────────────────

const StatCard: React.FC<StatCardProps> = ({ label, value, icon, color, bgColor, darkBg, description }) => (
  <Surface variant="card" className="p-5 flex-1 min-w-[180px]">
    <Flex align="center" gap={4}>
      <Box className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0 ${bgColor} ${darkBg}`}>
        {icon}
      </Box>
      <Stack spacing={0}>
        <Text size="xs" color="gray-500" weight="medium" className="uppercase tracking-wider">
          {label}
        </Text>
        <Heading level={3} className={`text-3xl font-bold ${color}`}>
          {value}
        </Heading>
        {description && <Text size="xs" color="gray-400">{description}</Text>}
      </Stack>
    </Flex>
  </Surface>
);

const QuickLink: React.FC<QuickLinkProps> = ({ title, description, icon, href, accent = "" }) => (
  <a
    href={href}
    className={`block group rounded-xl border-2 border-transparent p-5 transition-all duration-200 hover:border-current hover:shadow-lg bg-white dark:bg-white/[0.03] hover:bg-gray-50 dark:hover:bg-white/[0.06] ${accent}`}
    style={{ textDecoration: "none" }}
  >
    <Flex align="start" gap={4}>
      <Box className="text-3xl mt-0.5 shrink-0">{icon}</Box>
      <Stack spacing={1}>
        <Text weight="semibold" className="text-gray-800 dark:text-white group-hover:text-inherit">
          {title}
        </Text>
        <Text size="sm" color="gray-500">{description}</Text>
      </Stack>
    </Flex>
  </a>
);

// ── Page ────────────────────────────────────────────────────────────────────

export default function StudentHome() {
  const { user } = useAuth();
  const [groups, setGroups] = useState<any[]>([]);
  const [evaluations, setEvaluations] = useState<any[]>([]);
  const [grades, setGrades] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const firstName = (user as any)?.profile?.first_name || user?.email?.split("@")[0] || "Estudiante";

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const profileId = (user as any)?.profile?.id;
        if (!profileId) {
          setLoading(false);
          return;
        }

        const [allGroups, allEvaluations, allEnrollments, allGrades] = await Promise.all([
          groupService.get(),
          evaluationService.get(),
          enrollmentsService.searchByStudentId(profileId),
          gradeService.get(),
        ]);

        const enrolledGroupIds = new Set((allEnrollments || []).map((e: any) => String(e.group_id)));
        const enrollmentIds = new Set((allEnrollments || []).map((e: any) => String(e.id)));

        const myGroups = allGroups.filter((g: any) => enrolledGroupIds.has(String(g.id)));
        const myEvals = allEvaluations.filter((e: any) => enrolledGroupIds.has(String(e.group_id)));
        const myGrades = allGrades.filter((g: any) => enrollmentIds.has(String(g.enrollment_id)));

        setGroups(myGroups);
        setEvaluations(myEvals);
        setGrades(myGrades);
      } catch (err) {
        console.error("Error cargando datos del dashboard estudiantil:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, [user]);

  const stats = useMemo(() => {
    const totalGroups = groups.length;
    const totalEvals = evaluations.length;
    const sentGrades = grades.filter((g) => g.status === "SENT").length;
    const pendingEvals = totalEvals - grades.length;
    return {
      totalGroups,
      totalEvals,
      sentGrades,
      pendingEvals: pendingEvals > 0 ? pendingEvals : 0,
    };
  }, [groups, evaluations, grades]);

  const recentGrades = useMemo(() => {
    return [...grades]
      .filter((g) => g.status === "SENT")
      .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
      .slice(0, 5)
      .map((g) => {
        const { evaluationId } = gradeService.decodeObservations(g.observations);
        const evalItem = evaluations.find((e: any) => String(e.id) === evaluationId);
        return {
          ...g,
          evalName: evalItem?.name || "Evaluación desconocida",
          weight: evalItem?.weight || 0,
        };
      });
  }, [grades, evaluations]);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Buenos días" : hour < 18 ? "Buenas tardes" : "Buenas noches";

  return (
    <Box>
      <PageMeta title="Inicio — Estudiante" description="Panel principal del estudiante" />
      <PageBreadcrumb pageTitle="Inicio" />

      <Stack spacing={6}>
        {/* Welcome Banner */}
        <Box
          className="relative overflow-hidden rounded-2xl p-8"
          style={{ background: "linear-gradient(135deg, #059669 0%, #10b981 50%, #34d399 100%)" }}
        >
          <Box className="absolute -top-10 -right-10 w-48 h-48 rounded-full opacity-20" style={{ background: "rgba(255,255,255,0.3)" }} />
          <Box className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full opacity-10" style={{ background: "rgba(255,255,255,0.5)" }} />
          <Stack spacing={1} className="relative z-10">
            <Text className="text-emerald-100 text-sm font-medium uppercase tracking-widest">Panel del Estudiante</Text>
            <Heading level={2} className="text-white text-3xl font-bold">{greeting}, {firstName} 👋</Heading>
            <Text className="text-emerald-50 text-base mt-1">Aquí tienes un resumen de tu actividad académica actual.</Text>
          </Stack>
        </Box>

        {/* Stats Row */}
        {loading ? (
          <Surface variant="card" className="p-6 flex justify-center">
            <Text color="gray-500">Cargando estadísticas...</Text>
          </Surface>
        ) : (
          <Flex gap={4} wrap>
            <StatCard label="Asignaturas Inscritas" value={stats.totalGroups} icon="📚"
              color="text-indigo-600 dark:text-indigo-400" bgColor="bg-indigo-50" darkBg="dark:bg-indigo-950/30" />
            <StatCard label="Evaluaciones Totales" value={stats.totalEvals} icon="📝"
              color="text-violet-600 dark:text-violet-400" bgColor="bg-violet-50" darkBg="dark:bg-violet-950/30" />
            <StatCard label="Notas Oficiales" value={stats.sentGrades} icon="🎓"
              color="text-emerald-600 dark:text-emerald-400" bgColor="bg-emerald-50" darkBg="dark:bg-emerald-950/30" description="Calificadas y enviadas" />
            <StatCard label="Por Calificar" value={stats.pendingEvals} icon="⏳"
              color="text-amber-600 dark:text-amber-400" bgColor="bg-amber-50" darkBg="dark:bg-amber-950/30" description="Evaluaciones pendientes" />
          </Flex>
        )}

        <Flex gap={6} wrap className="items-start">
          {/* Quick Links */}
          <Surface variant="card" className="p-6 flex-1 min-w-[280px]">
            <Stack spacing={4}>
              <Stack spacing={0}>
                <Heading level={4} className="text-gray-800 dark:text-white font-semibold">Acceso Rápido</Heading>
                <Text size="sm" color="gray-500">Navega directamente a tus módulos</Text>
              </Stack>
              <Stack spacing={3}>
                <QuickLink href="/my-grades" icon="📊" title="Mis Notas" description="Consulta tus calificaciones por asignatura" accent="hover:text-emerald-600 dark:hover:text-emerald-400" />
                <QuickLink href="/my-rubrics" icon="📋" title="Mis Rúbricas" description="Revisa los criterios de evaluación de tus asignaturas" accent="hover:text-indigo-600 dark:hover:text-indigo-400" />
              </Stack>
            </Stack>
          </Surface>

          {/* Recent Grades */}
          <Surface variant="card" className="p-6 flex-1 min-w-[280px]">
            <Stack spacing={4}>
              <Stack spacing={0}>
                <Heading level={4} className="text-gray-800 dark:text-white font-semibold">Notas Recientes</Heading>
                <Text size="sm" color="gray-500">Tus últimas calificaciones oficiales</Text>
              </Stack>
              {loading ? (
                <Text color="gray-400" size="sm">Cargando...</Text>
              ) : recentGrades.length === 0 ? (
                <Box className="py-6 text-center">
                  <Text className="text-4xl mb-2">📭</Text>
                  <Text color="gray-400" size="sm">Sin notas recientes aún</Text>
                </Box>
              ) : (
                <Stack spacing={2}>
                  {recentGrades.map((g) => (
                    <Flex key={g.id} align="center" justify="between"
                      className="p-3 rounded-xl bg-gray-50 dark:bg-white/[0.03] hover:bg-gray-100 dark:hover:bg-white/[0.06] transition-colors">
                      <Stack spacing={0}>
                        <Text size="sm" weight="medium" className="text-gray-800 dark:text-white">{g.evalName}</Text>
                        <Text size="xs" color="gray-400">Peso: {g.weight}%</Text>
                      </Stack>
                      <Box className="text-sm font-bold px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300">
                        {g.final_score?.toFixed(2) ?? "—"}
                      </Box>
                    </Flex>
                  ))}
                </Stack>
              )}
            </Stack>
          </Surface>
        </Flex>
      </Stack>
    </Box>
  );
}
