import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import TableComponent, { ColumnConfig, ActionConfig } from "../../components/tables/TableComponet";
import { useEffect, useState } from "react";
import { Student, RegisterStudent } from "../../models/Users/Student";
import { Teacher, RegisterTeacher } from "../../models/Users/Teacher";
import { studentService } from "../../services/Users/studentService";
import { teacherService } from "../../services/Users/teacherService";
import UserAvatar from "../../components/common/UserAvatar";
import SelectTypeInputs from "../../components/form/composite/SelectTypeInputs";
import Button from "../../components/ui/button/Button";
import { PlusIcon, HorizontaLDots, PencilIcon, BoltIcon, EyeIcon } from "../../icons";
import FilterSection from "../../components/form/composite/FilterSection";
import CreateUpdateUserModal from "../../components/modal/management/Users/CreateUpdateUserModal";
import ActionModal from "../../components/modal/ActionModal";
import { userService } from "../../services/Users/userService";

export default function ManagementUser() {
  const [data, setData] = useState<(Student | Teacher)[]>([]);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<RegisterStudent | RegisterTeacher | null>(null);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const [userToChangeStatus, setUserToChangeStatus] = useState<Student | Teacher | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  // 🔹 Obtiene los datos de los usuarios
  const fetchData = async () => {
    const students = await studentService.get();
    const teachers = await teacherService.get();
    setData([...students, ...teachers]);
  };
  const columns: ColumnConfig[] = [
    { label: "Código", key: "code", type: "text" },
    {
      label: "Usuario",
      key: "user",
      type: "imgText",
      render: (row) => ({
        imgSrc: <UserAvatar seed={row.email} />,
        text: `${row.profile.first_name} ${row.profile.last_name}`
      })
    },
    { label: "Email", key: "email", type: "text" },
    {
      label: "Rol",
      key: "role",
      type: "status",
      render: (row) => ({
        status: row.role,
        textLogic: (s: string) => {
          return s === "STUDENT" ? "Estudiante" : s === "TEACHER" ? "Profesor" : s;
        },
        statusLogic: (s: string) => {
          return s === "STUDENT" ? "success" : s === "TEACHER" ? "warning" : "error";
        },
      })
    },
    {
      label: "Fecha de Creacion",
      key: "created_at",
      type: "date"
    },
    {
      label: "Estado", key: "is_active", type: "status",
      render: (row) => ({
        status: row.is_active,
        textLogic: (s: boolean) => {
          return s ? "Activo" : "Inactivo";
        },
        statusLogic: (s: boolean) => {
          return s ? "success" : "error";
        },
      })
    },
  ];

  const optionsRole = [
    { value: "STUDENT", label: "Estudiante" },
    { value: "TEACHER", label: "Profesor" }
  ];

  const optionsStatus = [
    { value: "true", label: "Activo" },
    { value: "false", label: "Inactivo" }
  ];

  const optionsUniversityCareer = [
    { value: "IS", label: "Sistemas" },
    { value: "ADM", label: "Administracion" }
  ]

  const handleSelectChange = (value: string) => {
    console.log("Selected value:", value);
  };

  const handleCreate = () => {
    setSelectedUser(null);
    setIsCreateModalOpen(true);
  }
  const handleUpdate = (userRaw: Student | Teacher) => {
    let user: RegisterStudent | RegisterTeacher = {
      ...userRaw,
      first_name: userRaw.profile.first_name,
      last_name: userRaw.profile.last_name,
      identification: userRaw.profile.identification,
    } as RegisterStudent | RegisterTeacher;
    if (userRaw.role === "TEACHER") {
      user = user as RegisterTeacher;
      user.specialty = userRaw.profile.specialty || "";
      user.phone = userRaw.profile.phone || "";
    }
    setSelectedUser(user);
    setIsCreateModalOpen(true);
  }
  const handleDisable = (user: Student | Teacher) => {
    setUserToChangeStatus(user);
    setIsStatusModalOpen(true);
  }

  const confirmStatusChange = async () => {
    if (!userToChangeStatus) return;
    try {
      const newStatus = !userToChangeStatus.is_active;
      await userService.update(userToChangeStatus.id, { is_active: newStatus } as any);
      setIsStatusModalOpen(false);
      fetchData();
    } catch (error) {
      console.error("Error al cambiar el estado del usuario:", error);
    }
  }

  const handleView = () => {
    console.log(" ver usuario")
  }

  const actions: ActionConfig[] = [
    {
      icon: <PencilIcon />,
      onAction: (row) => {
        handleUpdate(row as Student | Teacher);
      },
    },
    {
      icon: <HorizontaLDots />,
      actions: [
        {
          name: (row) => row.is_active ? "Desactivar" : "Activar",
          icon: <BoltIcon />,
          onAction: (row) => {
            handleDisable(row as Student | Teacher);
          },
        },
        {
          name: "Ver",
          icon: <EyeIcon />,
          onAction: () => {
            handleView();
          },
        }
      ]
    },
  ];

  return (
    <div>
      <PageMeta
        title="Gestión de Usuarios | TailAdmin"
        description="Página de gestión de usuarios"
      />
      <PageBreadcrumb pageTitle="Gestión De Usuarios" />
      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
        <FilterSection
          searchPlaceholder="Buscar usuarios..."
          onSearch={(val) => console.log("Buscando:", val)}
          primaryAction={
            <Button
              onClick={handleCreate}
              variant="primary"
              size="sm"
              startIcon={<PlusIcon className="w-4 h-4" />}
            >
              Agregar Usuario
            </Button>
          }
        >
          <div className="flex-1 min-w-[200px]">
            <SelectTypeInputs
              type="select"
              label="Rol"
              options={optionsRole}
              placeholder="Todos los roles"
              onChange={handleSelectChange}
            />
          </div>
          <div className="flex-1 min-w-[200px]">
            <SelectTypeInputs
              type="select"
              label="Estado"
              options={optionsStatus}
              placeholder="Todos los estados"
              onChange={handleSelectChange}
            />
          </div>
          <div className="flex-1 min-w-[200px]">
            <SelectTypeInputs
              type="select"
              label="Carrera"
              options={optionsUniversityCareer}
              placeholder="Todas las carreras"
              onChange={handleSelectChange}
            />
          </div>
          <div className="flex items-center gap-3 lg:pb-[1px]">
            <Button
              onClick={() => console.log("borrar filtros")}
              variant="outline"
              size="sm"
              className="w-full lg:w-auto"
            >
              Limpiar
            </Button>
          </div>
        </FilterSection>

        <div className="p-4 sm:p-6">
          <div className="space-y-6">
            <TableComponent columns={columns} data={data} actions={actions} />
          </div>
        </div>

        <CreateUpdateUserModal
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          onSuccess={fetchData}
          data={selectedUser}
        />

        <ActionModal
          isOpen={isStatusModalOpen}
          onClose={() => setIsStatusModalOpen(false)}
          onConfirm={confirmStatusChange}
          icon={<UserAvatar seed={userToChangeStatus?.email || ""} />}
          title={userToChangeStatus?.is_active ? "Desactivar Usuario" : "Activar Usuario"}
          question={`¿Estás seguro de que deseas ${userToChangeStatus?.is_active ? "desactivar" : "activar"} a este usuario?`}
          description={userToChangeStatus?.is_active 
            ? "El usuario ya no podrá iniciar sesión en la plataforma hasta que sea activado nuevamente."
            : "El usuario recuperará el acceso a la plataforma inmediatamente."}
          data={
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500 dark:text-gray-400">Usuario</span>
                <span className="font-medium text-gray-800 dark:text-white/90">
                  {userToChangeStatus?.profile.first_name} {userToChangeStatus?.profile.last_name}
                </span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500 dark:text-gray-400">Email</span>
                <span className="font-medium text-gray-800 dark:text-white/90">{userToChangeStatus?.email}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500 dark:text-gray-400">Código</span>
                <span className="px-2 py-0.5 rounded-md bg-gray-100 dark:bg-white/10 font-mono text-xs text-gray-600 dark:text-gray-300">
                  {userToChangeStatus?.code}
                </span>
              </div>
            </div>
          }
          confirmLabel={userToChangeStatus?.is_active ? "Desactivar" : "Activar"}
          variant={userToChangeStatus?.is_active ? "danger" : "primary"}
        />
      </div>
    </div>
  );
}