import sys
import os
import re

def generate_crud(interface_path, target_page_folder):
    # Normalize paths
    interface_path = os.path.normpath(interface_path)
    target_page_folder = os.path.normpath(target_page_folder)

    # Extract EntityName
    entity_name = os.path.splitext(os.path.basename(interface_path))[0]
    entity_name_lower = entity_name[0].lower() + entity_name[1:]

    # Module name from interface (for models and services)
    # Example: src/models/Pages/Users/RegistrationStudent.ts -> Users
    model_module_name = os.path.basename(os.path.dirname(interface_path))
    
    # Module name from target page folder (for pages, constants, reducers, components)
    # Example: src/pages/Management/ -> Management
    page_module_name = os.path.basename(target_page_folder)
    page_module_name_lower = page_module_name.lower()

    # Paths
    paths = {
        "service": f"src/services/{model_module_name}/{entity_name}Service.ts",
        "reducer": f"src/Reducer/{page_module_name}/{entity_name_lower}Reducer.ts",
        "config": f"src/constants/{page_module_name_lower}/{entity_name_lower}Config.tsx",
        "form_model": f"src/models/Components/form/{page_module_name_lower}/CreateUpdate{entity_name}Form.ts",
        "form_component": f"src/components/form/{page_module_name_lower}/CreateUpdate{entity_name}Form.tsx",
        "modal_component": f"src/components/modal/{page_module_name_lower}/CreateUpdate{entity_name}Modal.tsx",
        "page_component": os.path.join(target_page_folder, f"{entity_name}.tsx")
    }

    # Templates
    templates = {
        "service": f"""import {{ BaseService }} from "../BaseService";
import {{ {entity_name} }} from "../../models/Pages/{model_module_name}/{entity_name}";

class {entity_name}Service extends BaseService<{entity_name}> {{
    constructor() {{
        super("/api/{model_module_name.lower()}/{entity_name_lower}s");
    }}
}}

export const {entity_name_lower}Service = new {entity_name}Service();
""",
        "reducer": f"""import {{ {entity_name} }} from "../../models/Pages/{model_module_name}/{entity_name}";
import {{ createBaseReducer, BaseState, BaseAction }} from "../BaseReducer";

export type {entity_name}FilterState = {{
  search: string;
  status: string;
}};

export type {entity_name}State = BaseState<{entity_name}, {entity_name}, {entity_name}FilterState>;
export type {entity_name}Action = BaseAction<{entity_name}, {entity_name}, {entity_name}FilterState>;

export const initialFilters: {entity_name}FilterState = {{
  search: "",
  status: "",
}};

const {{ initialState, reducer }} = createBaseReducer<{entity_name}, {entity_name}, {entity_name}FilterState>(initialFilters);

export const initial{entity_name}State = initialState;
export const {entity_name_lower}Reducer = reducer;
""",
        "config": f"""import * as Yup from "yup";
import {{ ColumnConfig }} from "../../models/Components/tables/TableComponent";
import {{ {entity_name} }} from "../../models/Pages/{model_module_name}/{entity_name}";
import {{ PencilIcon, HorizontaLDots, BoltIcon, EyeIcon, PlusIcon }} from "../../icons";
import {{ ActionConfig }} from "../../models/Components/common/ActionButton";
import {{ Icon }} from "../../components/ui/Icon";
import {{ FilterFieldConfig }} from "../../models/Components/form/composite/FilterSection";
import {{ PageConfig }} from "../../models/Components/form/core/FormComponent";
import StatusIcon from "../../components/ui/StatusIcon";
import InfoList from "../../components/ui/InfoList";
import {{ AlertIcon }} from "../../icons";

export const entityName{entity_name} = "{entity_name}";

export const getPagesActions{entity_name} = (
    handleCreate: () => void,
): ActionConfig[] => [
    {{
        name: `Agregar ${{entityName{entity_name}}}`,
        icon: <Icon icon={{PlusIcon}} size={{4}} />,
        onAction: handleCreate,
        shortcut: "A",
        variant: "primary",
    }},
];

export const getFilterFields{entity_name} = (): FilterFieldConfig[] => [
    {{
        type: "select",
        name: "status",
        dataKey: "is_active",
        label: "Estado",
        options: [
            {{ value: true, label: "Activo" }},
            {{ value: false, label: "Inactivo" }},
        ],
        placeholder: "Todos los estados",
        shortcutKey: "E",
    }},
];

export const getColumns{entity_name} = (): ColumnConfig[] => [
    {{ label: "Nombre", key: "name", type: "text" }},
    {{
        label: "Estado", key: "is_active", type: "status",
        render: (row: {entity_name}) => ({{
            status: row.is_active,
            textLogic: (s: boolean) => s ? "Activo" : "Inactivo",
            statusLogic: (s: boolean) => s ? "success" : "error",
        }})
    }},
];

export const getActions{entity_name} = (
    handleUpdate: (row: {entity_name}) => void,
    handleDisable: (row: {entity_name}) => void,
    handleView: (row: {entity_name}) => void
): ActionConfig<{entity_name}>[] => [
    {{
        shortcut: "e",
        icon: <Icon icon={{PencilIcon}} size={{4}} />,
        onAction: (row) => handleUpdate(row),
    }},
    {{
        icon: <Icon icon={{HorizontaLDots}} size={{4}} />,
        shortcut: "o",
        actions: [
            {{
                name: (row) => row.is_active ? "Desactivar" : "Activar",
                shortcut: "d",
                icon: <Icon icon={{BoltIcon}} size={{4}} />,
                onAction: (row) => handleDisable(row),
            }},
            {{
                name: "Ver",
                shortcut: "v",
                icon: <Icon icon={{EyeIcon}} size={{4}} />,
                onAction: (row) => handleView(row),
            }}
        ]
    }},
];

    }}
];

export const getCrudModalIcon{entity_name} = (item: {entity_name}) => (
    <StatusIcon isActive={{item?.is_active}} icon={{<Icon icon={{AlertIcon}} />}} />
);

export const getRenderItemInfo{entity_name} = (item: {entity_name}) => (
    <InfoList items={{[{{ label: "Nombre", value: item?.name }}]}} />
);
""",
        "form_model": f"""import {{ {entity_name} }} from "../../../Pages/{model_module_name}/{entity_name}";
import {{ CreateUpdateFormProps }} from "../../modal/CreateUpdateModal";

export interface CreateUpdate{entity_name}FormProps extends CreateUpdateFormProps<{entity_name}> {{
}}
""",
        "form_component": f"""/* eslint-disable @typescript-eslint/no-explicit-any */
import {{ useMemo }} from "react";
import FormComponent from "../core/FormComponent";
import {{ CreateUpdate{entity_name}FormProps }} from "../../../models/Components/form/{page_module_name_lower}/CreateUpdate{entity_name}Form";
import {{ getForm{entity_name}, entityName{entity_name} }} from "../../../constants/{page_module_name_lower}/{entity_name_lower}Config";

const CreateUpdate{entity_name}Form: React.FC<CreateUpdate{entity_name}FormProps> = ({{ data, onCancel, onSave }}) => {{
    const isUpdate = !!data;

    const initialValues = useMemo(() => {{
        return data ? {{ ...data }} : {{}};
    }}, [data]);

    const formPages = useMemo(() => getForm{entity_name}(), []);

    const handleSubmit = async (values: any) => {{
        if (onSave) {{
            const {{ id, created_at, updated_at, ...data{entity_name} }} = values;
            await onSave(data{entity_name});
        }}
    }};

    return (
        <FormComponent
            title={{isUpdate ? `Actualizar ${{entityName{entity_name}}}` : `Crear Nuevo ${{entityName{entity_name}}}` }}
            pages={{formPages}}
            initialValues={{initialValues}}
            allowPageNavigation={{isUpdate}}
            onSubmit={{handleSubmit}}
            onCancel={{onCancel}}
            submitLabel={{isUpdate ? "Actualizar" : "Crear"}}
        />
    );
}};

export default CreateUpdate{entity_name}Form;
""",
        "modal_component": f"""import React from "react";
import CreateUpdateModal, {{ SpecificCreateUpdateModalProps }} from "../CreateUpdateModal";
import CreateUpdate{entity_name}Form from "../../form/{page_module_name_lower}/CreateUpdate{entity_name}Form";

/**
 * CreateUpdate{entity_name}Modal: Modal para la gestión de {entity_name_lower}s.
 */
const CreateUpdate{entity_name}Modal: React.FC<SpecificCreateUpdateModalProps> = (props) => (
  <CreateUpdateModal
    {{...props}}
    FormComponent={{CreateUpdate{entity_name}Form}}
    maxW="md"
  />
);

export default CreateUpdate{entity_name}Modal;
""",
        "page_component": f"""import {{ useMemo, useReducer }} from "react";
import {{ {entity_name_lower}Service }} from "../../services/{model_module_name}/{entity_name}Service";
import {{ AlertIcon }} from "../../icons";
import CreateUpdate{entity_name}Modal from "../../components/modal/{page_module_name_lower}/CreateUpdate{entity_name}Modal";
import {{ {entity_name_lower}Reducer, initial{entity_name}State }} from "../../Reducer/{page_module_name}/{entity_name_lower}Reducer";
import {{ useCrud }} from "../../hooks/useCrud";
import InfoList from "../../components/ui/InfoList";
import CrudPageLayout from "../../components/layout/CrudPageLayout";
import {{ 
  entityName{entity_name}, 
  getColumns{entity_name}, 
  getActions{entity_name}, 
  getFilterFields{entity_name}, 
  getPagesActions{entity_name},
  getCrudModalIcon{entity_name},
  getRenderItemInfo{entity_name} 
}} from "../../constants/{page_module_name_lower}/{entity_name_lower}Config";
import {{ ActionConfig }} from "../../models/Components/common/ActionButton";
import StatusIcon from "../../components/ui/StatusIcon";
import {{ Icon }} from "../../components/ui/Icon";

export default function {page_module_name}{entity_name}() {{
  const [state, dispatch] = useReducer({entity_name_lower}Reducer, initial{entity_name}State);
  const {{ createModal }} = state;

  const {{
    fetchData,
    handleCreate,
    handleUpdate,
    handleStatus: handleDisable,
    handleView,
    confirmStatusChange,
    handleSave
  }} = useCrud({{
    service: {entity_name_lower}Service,
    dispatch,
    state,
    entityName: entityName{entity_name},
    onLoad: true,
  }});

  const columns = useMemo(() => getColumns{entity_name}(), []);
  const actions = useMemo<ActionConfig[]>(() => 
    getActions{entity_name}(handleUpdate, handleDisable, handleView), 
  [handleUpdate, handleDisable, handleView]);
  
  const filterFields = useMemo(() => getFilterFields{entity_name}(), []);
  const pageActions = useMemo(() => getPagesActions{entity_name}(handleCreate), [handleCreate]);

  const crudModalIcon = useMemo(() => getCrudModalIcon{entity_name}, []);
  const renderItemInfo = useMemo(() => getRenderItemInfo{entity_name}, []);

  return (
    <CrudPageLayout
      title={{`Gestión de ${{entityName{entity_name}}}`}}
      description={{`Página de gestión de ${{entityName{entity_name}}}`}}
      breadcrumb={{`Gestión De ${{entityName{entity_name}}}`}}
      state={{state}}
      dispatch={{dispatch}}
      columns={{columns}}
      actions={{actions}}
      searchFields={{["name"]}}
      searchPlaceholder={{`Buscar ${{entityName{entity_name}}}...`}}
      filterFields={{filterFields}}
      pageActions={{pageActions}}
      createModal={{
        <CreateUpdate{entity_name}Modal
          isOpen={{createModal.isOpen}}
          onClose={{() => dispatch({{ type: "CLOSE_CREATE_MODAL" }})}}
          onSuccess={{fetchData}}
          onSave={{handleSave}}
          data={{createModal.selectedItem}}
        />
      }}
      entityName={{entityName{entity_name}}}
      onConfirmStatus={{confirmStatusChange}}
      crudModalIcon={{crudModalIcon}}
      renderItemInfo={{renderItemInfo}}
    />
  );
}}
"""
    }

    # Write files
    for key, path in paths.items():
        # Ensure directory exists
        os.makedirs(os.path.dirname(path), exist_ok=True)
        
        # Write template
        print(f"Generating {path}...")
        with open(path, "w", encoding="utf-8") as f:
            f.write(templates[key])

if __name__ == "__main__":
    if len(sys.argv) < 3:
        print("Usage: python generate_crud.py <interface_path> <target_page_folder>")
        sys.exit(1)
    
    generate_crud(sys.argv[1], sys.argv[2])
