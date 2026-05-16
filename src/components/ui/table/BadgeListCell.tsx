import { TableCell } from ".";
import Badge from "../badge/Badge";

export type BadgeListCellProps = {
  type: "badgeList";
  list: string[];
  maxVisible?: number;
};

const BadgeListCell = ({ list, maxVisible = 2, tag, children }: BadgeListCellProps & { tag?: "th" | "td" | "div", children?: React.ReactNode }) => {
    if (!list || list.length === 0) {
        return (
            <TableCell tag={tag} className="px-4 py-3 text-left">
                {children}
            </TableCell>
        );
    }

    const visibleItems = list.slice(0, maxVisible);
    const hiddenCount = list.length - maxVisible;

    return (
        <TableCell tag={tag} className="relative px-4 py-3 text-left">
            <div className="flex flex-wrap gap-1 items-center justify-start max-w-full">
                {visibleItems.map((item, idx) => (
                    <Badge key={idx} size="sm" color="primary" variant="light">
                        <span className="truncate max-w-[100px] inline-block" title={item}>
                            {item}
                        </span>
                    </Badge>
                ))}
                {hiddenCount > 0 && (
                    <Badge size="sm" color="light" variant="light">
                        <span className="font-medium">+{hiddenCount}</span>
                    </Badge>
                )}
            </div>
            {children}
        </TableCell>
    );
};

export default BadgeListCell;
