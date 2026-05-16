import React from "react";
import FilterSection from "../../../components/form/composite/FilterSection";
import TableComponent from "../../../components/tables/TableComponent";
import { DocsIcon, TrashBinIcon } from "../../../icons";
import { getColumnsCurrentGroupsForEnrollments } from "../../../constants/management/enrollmentsConfig";
import Box from "../../ui/layout/Box";
import Stack from "../../ui/layout/Stack";
import Flex from "../../ui/layout/Flex";
import Heading from "../../ui/typography/Heading";
import Text from "../../ui/typography/Text";
import IconBox from "../../ui/dataDisplay/IconBox";
import { Icon } from "../../ui/Icon";

interface CurrentEnrollmentsProps {
    data: any[];
    studentName: string;
    onRemove: (enrollmentId: string) => void;
    onSearch: (term: string) => void;
    onClear: () => void;
}

export const CurrentEnrollments: React.FC<CurrentEnrollmentsProps> = ({
    data,
    studentName,
    onRemove,
    onSearch,
    onClear,
}) => {

    const columns = React.useMemo(() => getColumnsCurrentGroupsForEnrollments(), []); 

    const actions = React.useMemo(() => [
        {
            icon: <Icon icon={TrashBinIcon} size={4} />,
            onAction: (row: any) => onRemove(row.enrollment_id),
            variant: "danger" as const,
        }
    ], [onRemove]);

    return (
        <Box flex={1} lgW="65%" pt={8} lgPt={0} lgPl={8} borderTop lgBorderTop={0} lgBorderLeft>
            <Stack spacing={6}>
                <Flex variant="row-sm">
                    <IconBox 
                        variant="brand" 
                        icon={<Icon icon={DocsIcon} size={5} color="brand-600" darkColor="brand-400" />} 
                    />
                    <Heading level={3}>
                        Materias inscritas por: <Text as="span" color="brand-600" darkColor="brand-400">{studentName || "Estudiante no seleccionado"}</Text>
                    </Heading>
                </Flex>

                <FilterSection
                    onSearch={onSearch}
                    searchFields={["group_code", "name", (g: any) => g.subject?.name ?? "", "study_plans"]}
                    searchPlaceholder="Filtrar materias..."
                    onClear={onClear}
                />
                
                <Box>
                    <TableComponent
                        columns={columns}
                        data={data}
                        actions={actions}
                    />
                </Box>
            </Stack>
        </Box>
    );
};
