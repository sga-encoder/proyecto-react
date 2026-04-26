import { TableCell } from ".";
import Badge from "../badge/Badge";
import { BadgeColor } from "../badge/Badge";

export type StatusCellProps = {
  type: "status";
  status: string;
  text: string;
  statusLogic: (status: string) => BadgeColor;
};

const StatusCell = ({ status, text, statusLogic }: { status: string, text: string, statusLogic: (status: string) => BadgeColor }) => {
    return (
        <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
            <Badge
                size="sm"
                color={statusLogic(status)}
            >
                {text}
            </Badge>
        </TableCell>
    )
}

export default StatusCell;