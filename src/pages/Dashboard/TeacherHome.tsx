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
import { rubricService } from "../../services/Rubric/RubricService";
import { evaluationService } from "../../services/Evaluation/EvaluationService";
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

export default function TeacherHome() {
  const { user } = useAuth();
  const [rubrics, setRubrics] = useState<any[]>([]);
  const [evaluations, setEvaluations] = useState<any[]>([]);
  const [grades, setGrades] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const firstName = (user as any)?.profile?.first_name || user?.email?.split("@")[0] || "Profesor";

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [r, e, g] = await Promise.all([
          rubricService.get(),
          evaluationService.get(),
          gradeService.get(),
        ]);
        setRubrics(r);
        setEvaluations(e);
        setGrades(g);
      } catch (err) {
        console.error("Error cargando datos del dashboard:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  const stats = useMemo(() => {
    const activeRubrics = rubrics.filter((r) => !r.is_archived).length;
    const sentGrades = grades.filter((g) => g.status === "SENT").length;
    const draftGrades = grades.filter((g) => g.status === "DRAFT").length;
    return { activeRubrics, sentGrades, draftGrades, totalEvaluations: evaluations.length };
  }, [rubrics, evaluations, grades]);

  const recentEvaluations = useMemo(() => {
    return [...evaluations]
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      .slice(0, 5);
  }, [evaluations]);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Buenos días" : hour < 18 ? "Buenas tardes" : "Buenas noches";

  return (
    <Box>
      <PageMeta title="Inicio — Profesor" description="Panel principal del profesor" />
      <PageBreadcrumb pageTitle="Inicio" />

      <Stack spacing={6}>
        {/* Welcome Banner */}
        <Box
          className="relative overflow-hidden rounded-2xl p-8"
          style={{ background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a78bfa 100%)" }}
        >
          <Box className="absolute -top-10 -right-10 w-48 h-48 rounded-full opacity-20" style={{ background: "rgba(255,255,255,0.3)" }} />
          <Box className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full opacity-10" style={{ background: "rgba(255,255,255,0.5)" }} />
          <Stack spacing={1} className="relative z-10">
            <Text className="text-indigo-200 text-sm font-medium uppercase tracking-widest">Panel del Profesor</Text>
            <Heading level={2} className="text-white text-3xl font-bold">{greeting}, {firstName} 👋</Heading>
            <Text className="text-indigo-100 text-base mt-1">Aquí tienes un resumen de tu actividad académica actual.</Text>
          </Stack>
        </Box>

        {/* Stats Row */}
        {loading ? (
          <Surface variant="card" className="p-6 flex justify-center">
            <Text color="gray-500">Cargando estadísticas...</Text>
          </Surface>
        ) : (
          <Flex gap={4} wrap>
            <StatCard label="Rúbricas Activas" value={stats.activeRubrics} icon="📋"
              color="text-indigo-600 dark:text-indigo-400" bgColor="bg-indigo-50" darkBg="dark:bg-indigo-950/30" />
            <StatCard label="Evaluaciones" value={stats.totalEvaluations} icon="📝"
              color="text-violet-600 dark:text-violet-400" bgColor="bg-violet-50" darkBg="dark:bg-violet-950/30" />
            <StatCard label="Notas Enviadas" value={stats.sentGrades} icon="✅"
              color="text-emerald-600 dark:text-emerald-400" bgColor="bg-emerald-50" darkBg="dark:bg-emerald-950/30" description="Estado SENT" />
            <StatCard label="Notas Borrador" value={stats.draftGrades} icon="✏️"
              color="text-amber-600 dark:text-amber-400" bgColor="bg-amber-50" darkBg="dark:bg-amber-950/30" description="Estado DRAFT" />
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
                <QuickLink href="/my-courses/grade" icon="📊" title="Calificaciones" description="Registra y revisa notas de tus grupos" accent="hover:text-blue-600 dark:hover:text-blue-400" />
                <QuickLink href="/my-courses/final-grades" icon="🏁" title="Notas Finales" description="Consolida y cierra el acta oficial" accent="hover:text-emerald-600 dark:hover:text-emerald-400" />
                <QuickLink href="/rubrics" icon="📋" title="Rúbricas" description="Gestiona tus criterios de evaluación" accent="hover:text-violet-600 dark:hover:text-violet-400" />
                <QuickLink href="/evaluation" icon="📝" title="Evaluaciones" description="Configura evaluaciones por grupo" accent="hover:text-indigo-600 dark:hover:text-indigo-400" />
              </Stack>
            </Stack>
          </Surface>

          {/* Recent Evaluations */}
          <Surface variant="card" className="p-6 flex-1 min-w-[280px]">
            <Stack spacing={4}>
              <Stack spacing={0}>
                <Heading level={4} className="text-gray-800 dark:text-white font-semibold">Evaluaciones Recientes</Heading>
                <Text size="sm" color="gray-500">Últimas evaluaciones registradas</Text>
              </Stack>
              {loading ? (
                <Text color="gray-400" size="sm">Cargando...</Text>
              ) : recentEvaluations.length === 0 ? (
                <Box className="py-6 text-center">
                  <Text className="text-4xl mb-2">📭</Text>
                  <Text color="gray-400" size="sm">Sin evaluaciones registradas aún</Text>
                </Box>
              ) : (
                <Stack spacing={2}>
                  {recentEvaluations.map((ev) => (
                    <Flex key={ev.id} align="center" justify="between"
                      className="p-3 rounded-xl bg-gray-50 dark:bg-white/[0.03] hover:bg-gray-100 dark:hover:bg-white/[0.06] transition-colors">
                      <Stack spacing={0}>
                        <Text size="sm" weight="medium" className="text-gray-800 dark:text-white">{ev.name}</Text>
                        <Text size="xs" color="gray-400">Peso: {ev.weight}%</Text>
                      </Stack>
                      <Box className="text-xs font-semibold px-2 py-1 rounded-full bg-indigo-100 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400">
                        {ev.weight}%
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
