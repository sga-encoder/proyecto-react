import React from "react";
import PageMeta from "../common/PageMeta";
import PageBreadcrumb from "../common/PageBreadCrumb";
import Surface from "../ui/layout/Surface";
import Box from "../ui/layout/Box";
import Flex from "../ui/layout/Flex";
import { AssignmentPageLayoutProps } from "../../models/Components/layout/AssignmentPageLayout";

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
}) => {
    return (
        <Box>
            <PageMeta title={title} description={description ?? ""} />
            <PageBreadcrumb pageTitle={breadcrumb} />

            <Surface variant="card">
                {filtersSlot}

                {isEntitySelected && (
                    <>
                        {summarySlot}

                        <Box p={4} smP={6}>
                            <Flex direction="col" gap={8} lgDirection="row" lgAlign="start">
                                {availableSlot}
                                {currentSlot}
                            </Flex>
                        </Box>
                    </>
                )}
            </Surface>
            
            {modalsSlot}
        </Box>
    );
};

export default AssignmentPageLayout;
