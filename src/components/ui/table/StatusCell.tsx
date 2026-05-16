import { TableCell } from ".";
import Badge from "../badge/Badge";
import { BadgeColor } from "../../../models/Components/ui/badge/Badge";

export type StatusCellProps = {
  type: "status";
  status: string;
  text?: string;
  textLogic?: (status: string) => string;
  statusLogic: (status: string) => BadgeColor;
};

const StatusCell = ({ status, text, textLogic, statusLogic, tag, children }: {status: string, text?: string, textLogic?: (status: string) => string, statusLogic: (status: string) => BadgeColor, tag?: "th" | "td" | "div", children?: React.ReactNode }) => {
    const displayText = textLogic ? textLogic(status) : (text || status);
    
    return (
        <TableCell tag={tag} className="relative px-4 py-3 text-gray-500 text-left text-theme-sm dark:text-gray-400">
            <div className="flex items-center justify-start">
                <Badge
                    size="sm"
                    color={statusLogic(status)}
                >
                    <span title={displayText as string}>{displayText}</span>
                </Badge>
            </div>
            {children}
        </TableCell>
    )
}

export default StatusCell;