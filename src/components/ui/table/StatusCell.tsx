import { TableCell } from ".";
import Badge from "../badge/Badge";
import { BadgeColor } from "../badge/Badge";

export type StatusCellProps = {
  type: "status";
  status: string;
  text?: string;
  textLogic?: (status: string) => string;
  statusLogic: (status: string) => BadgeColor;
};

const StatusCell = ({ status, text, textLogic, statusLogic, tag }: {status: string, text?: string, textLogic?: (status: string) => string, statusLogic: (status: string) => BadgeColor, tag?: "th" | "td" | "div" }) => {
    const displayText = textLogic ? textLogic(status) : (text || status);
    
    return (
        <TableCell tag={tag} className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
            <Badge
                size="sm"
                color={statusLogic(status)}
            >
                {displayText}
            </Badge>
        </TableCell>
    )
}

export default StatusCell;