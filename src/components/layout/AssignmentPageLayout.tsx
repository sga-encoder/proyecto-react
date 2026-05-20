import React from "react";
import PageMeta from "../common/PageMeta";
import PageBreadcrumb from "../common/PageBreadCrumb";
import Surface from "../ui/layout/Surface";
import Box from "../ui/layout/Box";
import Flex from "../ui/layout/Flex";
import Stack from "../ui/layout/Stack";
import { AssignmentPageLayoutProps } from "../../models/Components/layout/AssignmentPageLayout";
import { useKeyboard } from "../../hooks/useKeyboard";

const AssignmentPageLayout: React.FC<AssignmentPageLayoutProps> = ({
    title,
    description,
    breadcrumb,
    filtersSlot,
    summarySlot,
    isEntitySelected,
    availableSlot,
    currentSlot,
    modalsSlot,
    isLoading = false,
}) => {
    useKeyboard({
        shortcuts: {
            "focus-available-table-letter": {
                key: "a",
                scope: "global",
                description: "Enfocar tabla de disponibles (izquierda)",
                handler: () => {
                    const el = document.getElementById("available-table");
                    if (el) el.focus();
                }
            },
            "focus-current-table-letter": {
                key: "c",
                scope: "global",
                description: "Enfocar tabla de actuales/asignados (derecha)",
                handler: () => {
                    const el = document.getElementById("current-table");
                    if (el) el.focus();
                }
            },
            "focus-available-table-arrow": {
                key: "ArrowLeft",
                scope: "global",
                description: "Enfocar tabla de disponibles (izquierda)",
                handler: () => {
                    const el = document.getElementById("available-table");
                    if (el) el.focus();
                }
            },
            "focus-current-table-arrow": {
                key: "ArrowRight",
                scope: "global",
                description: "Enfocar tabla de actuales/asignados (derecha)",
                handler: () => {
                    const el = document.getElementById("current-table");
                    if (el) el.focus();
                }
            }
        }
    });

    return (
        <Box>
            <PageMeta title={title} description={description ?? ""} />
            <PageBreadcrumb pageTitle={breadcrumb} />

            <Surface variant="card">
                {filtersSlot}

                {isEntitySelected && (
                    <>
                        {isLoading ? (
                            <Box p={4} smP={6} borderBottom borderColor="gray-100" darkBorderColor="white/[0.05]">
                                <Flex justify="center" gap={8}>
                                    <Box className="w-24 h-12 bg-gray-200 dark:bg-slate-700 rounded animate-pulse" />
                                    <Box className="w-24 h-12 bg-gray-200 dark:bg-slate-700 rounded animate-pulse" />
                                    <Box className="w-24 h-12 bg-gray-200 dark:bg-slate-700 rounded animate-pulse" />
                                </Flex>
                            </Box>
                        ) : (
                            summarySlot
                        )}

                        <Box p={4} smP={6}>
                            {isLoading ? (
                                <Flex direction="col" gap={8} lgDirection="row" lgAlign="start">
                                    <Box lgW="50%" className="w-full">
                                        <Stack spacing={4}>
                                            <Box className="h-8 w-1/3 bg-gray-200 dark:bg-slate-700 rounded animate-pulse" />
                                            <Box className="h-10 w-full bg-gray-200 dark:bg-slate-700 rounded animate-pulse" />
                                            <Box className="h-64 w-full bg-gray-200 dark:bg-slate-700 rounded animate-pulse" />
                                        </Stack>
                                    </Box>
                                    <Box lgW="50%" className="w-full">
                                        <Stack spacing={4}>
                                            <Box className="h-8 w-1/3 bg-gray-200 dark:bg-slate-700 rounded animate-pulse" />
                                            <Box className="h-10 w-full bg-gray-200 dark:bg-slate-700 rounded animate-pulse" />
                                            <Box className="h-64 w-full bg-gray-200 dark:bg-slate-700 rounded animate-pulse" />
                                        </Stack>
                                    </Box>
                                </Flex>
                            ) : (
                                <Flex direction="col" gap={8} lgDirection="row" lgAlign="start">
                                    {availableSlot}
                                    {currentSlot}
                                </Flex>
                            )}
                        </Box>
                    </>
                )}
            </Surface>
            
            {modalsSlot}
        </Box>
    );
};

export default AssignmentPageLayout;
