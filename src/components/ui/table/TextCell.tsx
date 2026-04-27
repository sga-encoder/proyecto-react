import { TableCell } from ".";

export type TextCellProps = {
  type: "text";
  text: string;
};

const TextCell = ({ text, tag }: { text: string; tag?: "th" | "td" | "div" }) => {
    return (
        <TableCell tag={tag} className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                  {text}
        </TableCell>
    )

}

export default TextCell;