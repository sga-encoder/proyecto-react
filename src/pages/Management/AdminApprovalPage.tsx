/* src/pages/Management/AdminApprovalPage.tsx */
import { useState } from "react";
import { User } from "../../models/Pages/Management/Users/User";
import PendingUserApprovalTable from "../../components/management/PendingUserApprovalTable";

/* UI imports */
import { Flex } from "../../components/ui/layout/Flex";
import { Heading } from "../../components/ui/typography/Heading";
import { Text } from "../../components/ui/typography/Text";
import { InfoList } from "../../components/ui/InfoList";
import AssignmentSummary from "../../components/layout/AssignmentSummary";
import { SURFACE_VARIANTS, COLOR_TOKEN } from "../../components/ui/utils/variants";

export default function AdminApprovalPage() {
  const [approvedUsers, setApprovedUsers] = useState<User[]>([]);

  return (
        <Flex className="min-h-screen bg-gray-100 dark:bg-gray-900 p-8" direction="col" gap={8}>
      {/* Header */}
      <Flex direction="col" gap={2}>
        <Heading level={1} size="lg" className="text-gray-900">
          Panel de Aprobación de Usuarios
        </Heading>
        <Text variant="muted" className="mt-2">
          Gestiona los usuarios que solicitan acceso al sistema
        </Text>
      </Flex>

      {/* Stats – usa la variante de superficie “card” */}
      <Flex className={SURFACE_VARIANTS.card}>
        <AssignmentSummary
          stats={[
            {
              label: "Usuarios Aprobados",
              value: approvedUsers.length,
              type: "stat",
              variant: "blue",
            },
          ]}
        />
      </Flex>

      {/* Main Table – mismo “card” */
      }
              <Flex className={`${SURFACE_VARIANTS.card} w-full`} direction="col" gap={4}>
          <Heading level={2} size="md" className="text-gray-900">
            Usuarios Pendientes de Aprobación
          </Heading>
          <PendingUserApprovalTable
            onUserApproved={(user) => setApprovedUsers([...approvedUsers, user])}
          />
          
        </Flex>


      {/* Info Box – utiliza los tokens de color azul */}
            <Flex
          className={`mt-6 ${COLOR_TOKEN.blue.bg} ${COLOR_TOKEN.blue.darkBg} ${COLOR_TOKEN.blue.border} ${COLOR_TOKEN.blue.darkBorder} rounded-lg p-4`}
          direction="col"
          gap={2}
        >
          <Heading level={3} className="font-semibold text-blue-900">
            Códigos de Usuario
          </Heading>
          <InfoList
            items={[
              { label: "Estudiante", value: "STU-### (ej: STU-123)" },
              { label: "Profesor", value: "TCH-### (ej: TCH-456)" },
              { label: "Administrador", value: "ADM-### (ej: ADM-789)" },
              { label: "Pendiente", value: "NWU-### (ej: NWU-042)" },
            ]}
          />
          
        </Flex>

    </Flex>
  );
}
