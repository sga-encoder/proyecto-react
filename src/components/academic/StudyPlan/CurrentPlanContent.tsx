import React from "react";
import FilterSection from "../../../components/form/composite/FilterSection";
import TableComponent from "../../../components/tables/TableComponent";
import { PlusIcon, DocsIcon } from "../../../icons";
import { getColumnsStudyPlan, getActionsStudyPlan } from "../../../constants/academic/StudyPlan";
import { CurrentPlanContentProps } from "../../../models/Components/academic/studyPlan/CurrentPlanContent";

import Box from "../../ui/layout/Box";
import Stack from "../../ui/layout/Stack";
import Flex from "../../ui/layout/Flex";
import Heading from "../../ui/typography/Heading";
import Text from "../../ui/typography/Text";
import IconBox from "../../ui/dataDisplay/IconBox";
import { Icon } from "../../ui/Icon";

export const CurrentPlanContent: React.FC<CurrentPlanContentProps> = ({
    filterByName,
    selectedYear,
    selectedVersion,
    workingPlanItems,
    subjects,
    onSearch,
    onClear,
    handleCreateStudyPlan,
    handleEditStudyPlan,
    handleRemoveItem
}) => {
    const vStr = selectedVersion ? `${selectedVersion.major}.${selectedVersion.minor}` : "N/A";

    return (
        <Box flex={1} lgW="70%" pt={8} lgPt={0} lgPl={8} borderTop lgBorderTop={0} lgBorderLeft>
            <Stack spacing={6}>
                <Flex align="center" gap={3}>
                    <IconBox 
                        variant="brand" 
                        icon={<Icon icon={DocsIcon} size={5} color="brand-600" darkColor="brand-400" />} 
                    />
                    <Heading level={3}>
                        Contenido del Plan: <Text as="span" color="brand-600" darkColor="brand-400">{filterByName} ({selectedYear ?? 'N/A'}) - v{vStr}</Text>
                    </Heading>
                </Flex>

                <FilterSection
                    onSearch={onSearch}
                    searchFields={["name", "code"]}
                    searchPlaceholder="Filtrar contenido..."
                    searchShortcutKey="F"
                    onClear={onClear}
                    clearShortcutKey="L"
                    actions={[{
                        name: 'Agregar manual',
                        icon: <Icon icon={PlusIcon} size={4} />,
                        onAction: handleCreateStudyPlan,
                        shortcut: "A",
                        variant: "primary",
                    }]}
                />
                
                <Box>
                    <TableComponent
                        columns={getColumnsStudyPlan(subjects)}
                        data={workingPlanItems}
                        actions={getActionsStudyPlan(
                            handleEditStudyPlan,
                            handleRemoveItem
                        )}
                    />
                </Box>
            </Stack>
        </Box>
    );
};

