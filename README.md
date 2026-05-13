# Guía de Desarrollo del Proyecto

Guía completa para entender y crear nuevas páginas usando la arquitectura del proyecto. Cubre `TableComponent`, `FormComponent`, el sistema de atajos de teclado y el patrón CRUD estándar.

---

## Tabla de Contenidos

1. [Arquitectura General](#1-arquitectura-general)
2. [TableComponent](#2-tablecomponent)
3. [FormComponent](#3-formcomponent)
4. [Sistema de Atajos de Teclado](#4-sistema-de-atajos-de-teclado)
5. [Cómo Crear una Nueva Página CRUD](#5-cómo-crear-una-nueva-página-crud)
6. [Referencia Rápida](#6-referencia-rápida)

---

## 1. Arquitectura General

El proyecto usa un patrón en capas bien definido para páginas de gestión de datos:

```
Page (src/pages/)
  └── CrudPageLayout              ← Layout estándar CRUD
        ├── FilterSection         ← Búsqueda y filtros
        ├── TableComponent        ← Tabla de datos
        └── CrudModals            ← Modales de confirmación

Lógica (src/hooks/ + src/Reducer/ + src/constants/)
  ├── useCrud                     ← Operaciones CRUD genéricas
  ├── BaseReducer / createBaseReducer   ← Estado de la página
  └── *Config.tsx                 ← Columnas, acciones, filtros, formulario

Formulario (dentro del modal)
  └── FormComponent               ← Formulario declarativo multi-paso
```

Cada página real (no Example) sigue exactamente este patrón, lo que hace que agregar una nueva entidad sea un proceso predecible y rápido.

---

## 2. TableComponent

**Ruta:** `src/components/tables/TableComponent.tsx`

Componente de tabla con soporte responsivo (tabla en desktop, tarjetas en móvil), selección de filas, acciones por fila y atajos de teclado integrados.

### Props

| Prop | Tipo | Descripción |
|------|------|-------------|
| `data` | `any[]` | Array de objetos a mostrar |
| `columns` | `ColumnConfig[]` | Definición de columnas |
| `actions` | `ActionConfig[]` | Acciones disponibles por fila (opcional) |

### ColumnConfig

```ts
interface ColumnConfig {
  label: string;            // Encabezado de la columna
  key: string;              // Campo del objeto (soporta notación punto: "profile.name")
  type: "text" | "imgText" | "multiImg" | "status" | "date";
  default?: any;            // Valor por defecto si la key no existe
  render?: (row: any) => any; // Transformación personalizada del valor
}
```

#### Tipos de celda disponibles

**`text`** — texto simple:
```ts
{ label: "Código", key: "code", type: "text" }
```

**`status`** — badge de estado (requiere `render` para configurar lógica):
```ts
{
  label: "Estado",
  key: "is_active",
  type: "status",
  render: (row) => ({
    status: row.is_active,
    textLogic: (s: boolean) => s ? "Activo" : "Inactivo",
    statusLogic: (s: boolean) => s ? "success" : "error",
  })
}
```

**`imgText`** — imagen + texto (para avatares con nombre):
```ts
{
  label: "Usuario",
  key: "profile",
  type: "imgText",
  render: (row) => ({
    image: row.profile.avatar_url,
    text: `${row.profile.first_name} ${row.profile.last_name}`,
  })
}
```

**`date`** — fecha formateada:
```ts
{ label: "Fecha", key: "created_at", type: "date" }
```

### ActionConfig (acciones por fila)

```ts
interface ActionConfig<T = any> {
  name?: string | ((row: T) => string);  // Nombre (puede ser dinámico)
  icon?: ReactNode;                       // Ícono del botón
  shortcut?: string;                      // Tecla del atajo (una letra)
  variant?: "primary" | "outline" | ...;
  onAction?: (row: T) => void;            // Acción directa
  actions?: ActionConfig<T>[];            // Sub-acciones (genera dropdown)
  disabled?: boolean | ((row: T) => boolean);
}
```

**Ejemplo — acción simple + dropdown:**
```ts
const actions: ActionConfig<Career>[] = [
  {
    shortcut: "e",
    icon: <Icon icon={PencilIcon} size={4} />,
    onAction: (row) => handleUpdate(row),
  },
  {
    icon: <Icon icon={HorizontaLDots} size={4} />,
    shortcut: "o",
    actions: [                            // ← genera un dropdown
      {
        name: (row) => row.is_active ? "Desactivar" : "Activar",
        shortcut: "d",
        icon: <Icon icon={BoltIcon} size={4} />,
        onAction: (row) => handleDisable(row),
      },
      {
        name: "Ver",
        shortcut: "v",
        icon: <Icon icon={EyeIcon} size={4} />,
        onAction: (row) => handleView(row),
      }
    ]
  },
];
```

### Atajos automáticos de la tabla

Al hacer clic en la tabla (activando el scope `table`):

| Atajo | Acción |
|-------|--------|
| `1`–`9` | Selecciona la fila correspondiente |
| `↑` / `↓` | Navega entre filas |
| `Ctrl/Cmd + Alt + [shortcut]` | Ejecuta la acción de la fila seleccionada |
| `Escape` | Deselecciona la fila activa |

---

## 3. FormComponent

**Ruta:** `src/components/form/core/FormComponent.tsx`

Formulario declarativo multi-paso basado en Formik + Yup. Define todo el formulario mediante configuración de datos (sin JSX en la página).

### Props principales

| Prop | Tipo | Descripción |
|------|------|-------------|
| `pages` | `PageConfig[]` | Configuración declarativa del formulario (pasos) |
| `onSubmit` | `(values, helpers) => void` | Callback al enviar el último paso |
| `initialValues` | `FormikValues` | Valores iniciales (para modo edición) |
| `title` | `string` | Título del formulario (opcional) |
| `submitLabel` | `string` | Texto del botón enviar (default: `"Guardar"`) |
| `allowPageNavigation` | `boolean` | Permite navegar libremente entre pasos |
| `onCancel` | `() => void` | Callback para el botón "Cancelar" / `Escape` |

### Estructura de PageConfig

```ts
interface PageConfig {
  title?: string;          // Título del paso
  sections: Section[];     // Secciones = filas del formulario
}

// Una Section es un array de FieldConfig (campos en la misma fila)
type Section = FieldConfig[];
```

### FieldConfig — tipos de campo disponibles

```ts
type FieldConfig = {
  type: string;            // Tipo del campo (ver abajo)
  name: string;            // Key en los valores de Formik
  label?: string;          // Etiqueta visible
  placeholder?: string;
  value?: any;             // Valor inicial por defecto
  hidden?: boolean;        // Oculta el campo (se incluye en valores pero no se muestra)
  validation?: Yup.Schema; // Validación Yup para este campo
  id?: string;             // ID del elemento HTML (para atajos de foco)
}
```

#### Tipos de campo soportados

| `type` | Descripción |
|--------|-------------|
| `"text"` | Input de texto |
| `"textarea"` | Área de texto |
| `"email"` | Input email |
| `"password"` | Input contraseña |
| `"number"` | Input numérico |
| `"select"` | Select desplegable |
| `"multi-select"` | Select múltiple |
| `"checkbox"` | Casilla de verificación |
| `"switch"` | Toggle switch |
| `"switcher"` | Selector de sección condicional (muestra/oculta secciones) |
| `"date"` | Selector de fecha |
| `"table"` | Tabla interactiva embebida con selección de filas (`subType: "checkbox" | "radio"`) |

### Ejemplo completo de páginas

```ts
// src/constants/academic/careerConfig.tsx
export const getformUpdateCreateCareer = (): PageConfig[] => [
  {
    title: "Datos de la Carrera",
    sections: [
      // Cada array interno = una fila del formulario
      [
        {
          type: "text",
          name: "code",
          label: "Código",
          placeholder: "Ej. ING-SIS",
          validation: Yup.string().required("El código es requerido"),
        },
      ],
      [
        {
          type: "text",
          name: "name",
          label: "Nombre",
          placeholder: "Ej. Ingeniería de Sistemas",
          validation: Yup.string().required("El nombre es requerido"),
        },
      ],
      [
        {
          type: "textarea",
          name: "description",
          label: "Descripción",
          validation: Yup.string().required("La descripción es requerida"),
        },
      ],
    ],
  },
];
```

**Tabla embebida con selección:**
```ts
export const getFormWithTable = (): PageConfig[] => [
  {
    title: "Asignar Estudiantes",
    sections: [
      [
        {
          type: "table",
          subType: "checkbox", // "checkbox" (múltiple) o "radio" (único)
          name: "selected_students", // Key que recibirá el array de filas seleccionadas
          data: [...], // Array de datos a mostrar
          columns: [...], // Definición de columnas estándar
          filterConfig: { // (Opcional) Agrega barra de búsqueda/filtros internamente
            searchFields: ["first_name", "last_name", "code"],
            searchPlaceholder: "Buscar estudiante..."
          }
        }
      ]
    ]
  }
]
```

**Formulario multi-paso (dos páginas):**
```ts
export const getformCreateUser = (): PageConfig[] => [
  {
    title: "Datos Personales",
    sections: [
      [
        { type: "text", name: "first_name", label: "Nombre", validation: Yup.string().required() },
        { type: "text", name: "last_name", label: "Apellido", validation: Yup.string().required() },
      ],
      [
        { type: "email", name: "email", label: "Correo", validation: Yup.string().email().required() },
      ],
    ],
  },
  {
    title: "Acceso",
    sections: [
      [
        { type: "password", name: "password", label: "Contraseña", validation: Yup.string().min(8).required() },
      ],
      [
        {
          type: "select",
          name: "role",
          label: "Rol",
          options: [
            { value: "STUDENT", label: "Estudiante" },
            { value: "TEACHER", label: "Docente" },
          ],
          validation: Yup.string().required(),
        },
      ],
    ],
  },
];
```

### Atajos automáticos del formulario

| Atajo | Acción |
|-------|--------|
| `Ctrl/Cmd + Alt + [a-z]` | Enfoca el campo asignado (se asigna alfabéticamente) |
| `Ctrl/Cmd + →` | Avanza al siguiente paso |
| `Ctrl/Cmd + ←` | Retrocede al paso anterior |
| `Ctrl/Cmd + Enter` | Envía el formulario |
| `Ctrl/Cmd + Alt + Escape` | Cancela el formulario |

---

## 4. Sistema de Atajos de Teclado

### Cómo funciona

El sistema usa un `KeyboardProvider` en la raíz de la app que mantiene una **pila de scopes**. Solo los atajos del scope activo se ejecutan.

**Scopes disponibles:** `"global"` | `"table"` | `"form"` | `"modal"` | `"sidebar"`

```
Pila de scopes: [global] → [global, table] → [global, table, form]
                 ↑ activo siempre es el último elemento
```

### Modificadores

- Los atajos de campos y filas usan `Ctrl/Cmd + Alt + tecla`
- Los atajos de navegación (Enter, →, ←, Escape) NO requieren modificador adicional cuando el scope está activo
- En Mac, `Cmd` actúa como `Ctrl`

### Registrar atajos en una página nueva

Usa el hook `useKeyboard` directamente en el componente:

```ts
import { useKeyboard } from "../../hooks/useKeyboard";

// En el componente:
useKeyboard({
  shortcuts: {
    "entity-create": {
      key: "n",
      mod: true,    // requiere Ctrl/Cmd
      alt: true,    // requiere Alt
      scope: "global",
      description: "Crear nuevo elemento",
      handler: handleCreate,
    },
    "entity-refresh": {
      key: "r",
      mod: true,
      alt: true,
      scope: "global",
      description: "Refrescar lista",
      handler: fetchData,
    },
  },
});
```

> Los atajos de `TableComponent` y `FormComponent` se registran automáticamente — no necesitas hacerlo manualmente para ellos.

### ShortcutHint — indicador visual

El componente `ShortcutHint` muestra una insignia con la tecla del atajo. Aparece **solo** cuando el usuario mantiene presionado `Ctrl/Cmd + Alt` (modo atajo activo):

```tsx
import ShortcutHint from "../common/ShortcutHint";

<Button className="group relative">
  <ShortcutHint
    shortcutKey="N"
    scope="global"           // Solo visible si este scope está activo
    className="-top-3 -right-2 opacity-0 group-hover:opacity-100 transition-opacity"
  />
  Crear Nuevo
</Button>
```

---

## 5. Cómo Crear una Nueva Página CRUD

Sigue estos pasos para agregar una nueva entidad al proyecto. El ejemplo usa una entidad `Departamento`.

### Paso 1 — Crear el modelo

```ts
// src/models/Pages/Academic/Department.ts
export interface Department {
  id: number;
  code: string;
  name: string;
  is_active: boolean;
}
```

### Paso 2 — Crear el servicio

```ts
// src/services/Academic/DepartmentService.ts
import { BaseService } from "../BaseService";
import { Department } from "../../models/Pages/Academic/Department";

class DepartmentService extends BaseService<Department> {
  constructor() {
    super("/academic/departments/");
  }
}

export const departmentService = new DepartmentService();
```

### Paso 3 — Crear el Reducer

```ts
// src/Reducer/Academic/departmentReducer.ts
import { Department } from "../../models/Academic/Department";
import { createBaseReducer, BaseState, BaseAction } from "../BaseReducer";

export type DepartmentFilterState = {
  search: string;
  status: string;
};

export type DepartmentState = BaseState<Department, Department, DepartmentFilterState>;
export type DepartmentAction = BaseAction<Department, Department, DepartmentFilterState>;

const initialFilters: DepartmentFilterState = { search: "", status: "" };
const { initialState, reducer } = createBaseReducer<Department, Department, DepartmentFilterState>(initialFilters);

export const initialDepartmentState = initialState;
export const departmentReducer = reducer;
```

### Paso 4 — Crear la configuración (config)

Este archivo centraliza columnas, acciones, filtros y definición del formulario:

```tsx
// src/constants/academic/departmentConfig.tsx
import * as Yup from "yup";
import { PencilIcon, BoltIcon, PlusIcon, HorizontaLDots } from "../../icons";
import { Icon } from "../../components/ui/Icon";
import { ColumnConfig } from "../../models/Components/tables/TableComponent";
import { ActionConfig } from "../../models/Components/common/ActionButton";
import { FilterFieldConfig } from "../../models/Components/form/composite/FilterSection";
import { PageConfig } from "../../models/Components/form/core/FormComponent";
import { Department } from "../../models/Pages/Academic/Department";

export const entityNameDepartment = "Departamento";

// ── Acciones de página (botones en la barra superior) ──
export const getPagesActionsDepartment = (handleCreate: () => void): ActionConfig[] => [
  {
    name: `Agregar ${entityNameDepartment}`,
    icon: <Icon icon={PlusIcon} size={4} />,
    onAction: handleCreate,
    shortcut: "A",
    variant: "primary",
  },
];

// ── Filtros ──
export const getFilterFieldsDepartment = (): FilterFieldConfig[] => [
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

// ── Columnas de la tabla ──
export const getColumnsDepartment = (): ColumnConfig[] => [
  { label: "Código", key: "code", type: "text" },
  { label: "Nombre", key: "name", type: "text" },
  {
    label: "Estado",
    key: "is_active",
    type: "status",
    render: (row: Department) => ({
      status: row.is_active,
      textLogic: (s: boolean) => (s ? "Activo" : "Inactivo"),
      statusLogic: (s: boolean) => (s ? "success" : "error"),
    }),
  },
];

// ── Acciones de fila ──
export const getActionsDepartment = (
  handleUpdate: (row: Department) => void,
  handleDisable: (row: Department) => void,
  handleView: (row: Department) => void
): ActionConfig<Department>[] => [
  {
    shortcut: "e",
    icon: <Icon icon={PencilIcon} size={4} />,
    onAction: (row) => handleUpdate(row),
  },
  {
    icon: <Icon icon={HorizontaLDots} size={4} />,
    shortcut: "o",
    actions: [
      {
        name: (row) => (row.is_active ? "Desactivar" : "Activar"),
        shortcut: "d",
        icon: <Icon icon={BoltIcon} size={4} />,
        onAction: (row) => handleDisable(row),
      },
    ],
  },
];

// ── Formulario crear/editar ──
export const getFormDepartment = (): PageConfig[] => [
  {
    title: "Datos del Departamento",
    sections: [
      [
        {
          type: "text",
          name: "code",
          label: "Código",
          placeholder: "Ej. DEP-01",
          validation: Yup.string().required("El código es requerido"),
        },
      ],
      [
        {
          type: "text",
          name: "name",
          label: "Nombre",
          placeholder: "Ej. Ciencias Básicas",
          validation: Yup.string().required("El nombre es requerido"),
        },
      ],
    ],
  },
];
```

### Paso 5 — Crear el formulario (Form component)

```tsx
// src/components/form/academic/CreateUpdateDepartmentForm.tsx
import FormComponent from "../core/FormComponent";
import { FormikValues } from "formik";
import { getFormDepartment } from "../../../constants/academic/departmentConfig";

interface Props {
  onSubmit: (values: FormikValues) => void;
  onCancel: () => void;
  initialValues?: FormikValues;
}

export default function CreateUpdateDepartmentForm({ onSubmit, onCancel, initialValues }: Props) {
  return (
    <FormComponent
      pages={getFormDepartment()}
      onSubmit={(values, helpers) => {
        onSubmit(values);
        helpers.setSubmitting(false);
      }}
      initialValues={initialValues}
      onCancel={onCancel}
      submitLabel="Guardar"
    />
  );
}
```

### Paso 6 — Crear el modal

```tsx
// src/components/modal/academic/CreateUpdateDepartmentModal.tsx
import { CreateUpdateModal } from "../../modal/CreateUpdateModal";
import CreateUpdateDepartmentForm from "../../form/academic/CreateUpdateDepartmentForm";
import { FormikValues } from "formik";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  onSave: (values: FormikValues) => void;
  data?: any;
}

export default function CreateUpdateDepartmentModal({ isOpen, onClose, onSuccess, onSave, data }: Props) {
  return (
    <CreateUpdateModal isOpen={isOpen} onClose={onClose} title="Departamento">
      <CreateUpdateDepartmentForm
        onSubmit={async (values) => {
          await onSave(values);
          onSuccess();
        }}
        onCancel={onClose}
        initialValues={data}
      />
    </CreateUpdateModal>
  );
}
```

### Paso 7 — Crear la página

```tsx
// src/pages/Academic/Departments.tsx
import { useMemo, useReducer } from "react";
import { departmentService } from "../../services/Academic/DepartmentService";
import { departmentReducer, initialDepartmentState } from "../../Reducer/Academic/departmentReducer";
import { useCrud } from "../../hooks/useCrud";
import CrudPageLayout from "../../components/layout/CrudPageLayout";
import InfoList from "../../components/ui/InfoList";
import CreateUpdateDepartmentModal from "../../components/modal/academic/CreateUpdateDepartmentModal";
import {
  entityNameDepartment,
  getColumnsDepartment,
  getActionsDepartment,
  getFilterFieldsDepartment,
  getPagesActionsDepartment,
} from "../../constants/academic/departmentConfig";
import { ActionConfig } from "../../models/Components/common/ActionButton";

export default function AcademicDepartments() {
  const [state, dispatch] = useReducer(departmentReducer, initialDepartmentState);
  const { createModal } = state;

  const {
    fetchData,
    handleCreate,
    handleUpdate,
    handleStatus: handleDisable,
    handleView,
    confirmStatusChange,
    handleSave,
  } = useCrud({
    service: departmentService,
    dispatch,
    state,
    entityName: entityNameDepartment,
    onLoad: true,
  });

  const columns = useMemo(() => getColumnsDepartment(), []);
  const actions = useMemo<ActionConfig[]>(
    () => getActionsDepartment(handleUpdate, handleDisable, handleView),
    [handleUpdate, handleDisable, handleView]
  );
  const filterFields = useMemo(() => getFilterFieldsDepartment(), []);
  const pageActions = useMemo(() => getPagesActionsDepartment(handleCreate), [handleCreate]);

  return (
    <CrudPageLayout
      title={`Gestión de ${entityNameDepartment}`}
      description={`Página de gestión de ${entityNameDepartment}`}
      breadcrumb={`Gestión De ${entityNameDepartment}`}
      state={state}
      dispatch={dispatch}
      columns={columns}
      actions={actions}
      searchFields={["name", "code"]}
      searchPlaceholder={`Buscar ${entityNameDepartment}...`}
      filterFields={filterFields}
      pageActions={pageActions}
      createModal={
        <CreateUpdateDepartmentModal
          isOpen={createModal.isOpen}
          onClose={() => dispatch({ type: "CLOSE_CREATE_MODAL" })}
          onSuccess={fetchData}
          onSave={handleSave}
          data={createModal.selectedItem}
        />
      }
      entityName={entityNameDepartment}
      onConfirmStatus={confirmStatusChange}
      renderItemInfo={(item) => (
        <InfoList items={[{ label: "Nombre", value: item?.name }]} />
      )}
    />
  );
}
```

### Paso 8 — Registrar la ruta en App.tsx

```tsx
// src/App.tsx — agregar dentro del bloque ProtectedRoute
import AcademicDepartments from "./pages/Academic/Departments";

// Dentro de <Route element={<ProtectedRoute />}> → <Route element={<AppLayout />}>:
<Route path="/academic/departments" element={<AcademicDepartments />} />
```

### Paso 9 — Agregar al Sidebar (opcional)

Agregar el ítem de navegación en `src/components/SideBar/Section.tsx` siguiendo el patrón de los ítems existentes de la sección `academic`.

---

## 6. Referencia Rápida

### Archivos a crear por entidad nueva

| Archivo | Propósito |
|---------|-----------|
| `src/models/Pages/[Módulo]/[Entidad].ts` | Interfaz TypeScript de la entidad |
| `src/services/[Módulo]/[Entidad]Service.ts` | Servicio HTTP (extiende BaseService) |
| `src/Reducer/[Módulo]/[entidad]Reducer.ts` | Estado + reducer (usa `createBaseReducer`) |
| `src/constants/[módulo]/[entidad]Config.tsx` | Columnas, acciones, filtros, formulario |
| `src/components/form/[módulo]/CreateUpdate[Entidad]Form.tsx` | Wrapper de FormComponent |
| `src/components/modal/[módulo]/CreateUpdate[Entidad]Modal.tsx` | Modal con el form |
| `src/pages/[Módulo]/[Entidades].tsx` | Página con CrudPageLayout |

### Atajos de teclado por scope

| Scope | Activación | Atajos disponibles |
|-------|-----------|-------------------|
| `global` | Siempre activo | Atajos de página (crear, refrescar, filtrar) |
| `table` | Clic sobre la tabla | `1-9` filas, `↑↓` navegación, letras de acciones |
| `form` | Al montar el formulario | `Ctrl+Alt+a-z` campos, `Ctrl+→/←` pasos, `Ctrl+Enter` enviar |
| `modal` | Al abrir un modal | Atajos específicos del modal |

### Convenciones de nombres de atajos

- **Página:** letra mayúscula (`"A"` para Agregar, `"E"` para Estado, `"F"` para Filtrar)
- **Acciones de fila:** letra minúscula (`"e"` editar, `"d"` desactivar, `"v"` ver, `"o"` opciones)
- **Campos de formulario:** asignados automáticamente en orden alfabético por `FormComponent`

### Patrón de fetchData personalizado

Cuando una entidad necesita combinar múltiples endpoints (como Users que mezcla students + teachers):

```ts
useCrud({
  service: userService,          // servicio base (para create/update/delete)
  dispatch,
  state,
  entityName: entityNameUser,
  onLoad: true,
  customFetch: async () => {    // ← sobreescribe el GET estándar
    const students = await studentService.get();
    const teachers = await teacherService.get();
    dispatch({ type: "SET_DATA", payload: [...students, ...teachers] });
  },
  transformUpdateData: (raw) => ({ // ← transforma datos antes de abrir modal edición
    ...raw,
    first_name: raw.profile.first_name,
    last_name: raw.profile.last_name,
  }),
});
```

---

## 7. Automatización: Generador de CRUD

Para acelerar el desarrollo, existe un script de automatización que genera todos los archivos necesarios para un CRUD básico a partir de una interfaz de modelo.

### Qué genera el script
1.  **Servicio**: Configurado con el endpoint base.
2.  **Reducer**: Estado inicial y lógica de base.
3.  **Configuración**: Columnas, acciones, filtros y esquema de formulario.
4.  **Formulario**: Componente wrapper de `FormComponent`.
5.  **Modal**: Componente wrapper de `CreateUpdateModal`.
6.  **Página**: Página completa con `CrudPageLayout`.

### Requisitos
- Tener instalado Python 3.

### Uso
Ejecuta el script desde la raíz del proyecto pasando la ruta de la interfaz `.ts` y la carpeta de destino en `src/pages/`.

```bash
python3 scripts/generate_crud.py <ruta_interfaz_modelo> <carpeta_paginas>
```

**Ejemplo:**
Si quieres crear la gestión de "Profesores" y ya tienes la interfaz en `src/models/Pages/Users/Teacher.ts`:

```bash
python3 scripts/generate_crud.py src/models/Pages/Users/Teacher.ts src/pages/Management/
```

Esto creará automáticamente:
- `src/services/Users/TeacherService.ts`
- `src/Reducer/Management/teacherReducer.ts`
- `src/constants/management/teacherConfig.tsx`
- `src/components/form/management/CreateUpdateTeacherForm.tsx`
- `src/components/modal/management/CreateUpdateTeacherModal.tsx`
- `src/pages/Management/Teacher.tsx`

> [!IMPORTANT]
> Después de generar los archivos, recuerda registrar la nueva ruta en `App.tsx` y (opcionalmente) agregarla al Sidebar.
