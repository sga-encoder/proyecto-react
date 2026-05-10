import { TableCell } from ".";

export type TextCellProps = {
  type: "text";
  text: string;
};

const TextCell = ({ text, tag, children }: { text: string; tag?: "th" | "td" | "div"; children?: React.ReactNode }) => {
    return (
        <TableCell tag={tag} className="relative px-4 py-3 text-gray-500 text-left text-theme-sm dark:text-gray-400">
            <div className="flex items-center justify-start gap-2">
                {children}
                <div title={text}>
                    {text}
                </div>
            </div>
        </TableCell>
    )

}

export default TextCell;