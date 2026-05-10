import {
  TableCell,
} from ".";

export type ImgTextCellProps = {
  type: "imgText";
  imgSrc: string | React.ReactNode;
  text: string;
  subText?: string;
};

const ImgTextCell = ({ imgSrc, text, subText, tag, children }: { imgSrc: string | React.ReactNode; text: string; subText?: string; tag?: "th" | "td" | "div"; children?: React.ReactNode }) => {
    return (
        <TableCell tag={tag} className="relative px-5 py-4 sm:px-6 text-left">
            {children}
            <div className="flex items-center justify-start gap-3">
                <div className="w-10 h-10 overflow-hidden rounded-full flex shrink-0 items-center justify-center">
                    {typeof imgSrc === "string" ? (
                      <img
                        width={40}
                        height={40}
                        src={imgSrc}
                        alt={text}
                      />
                    ) : (
                      imgSrc
                    )}
                </div>
                <div className="flex flex-col min-w-0 text-left items-start">
                    <span className="block font-medium text-gray-800 text-theme-sm dark:text-white/90" title={text}>
                        {text}
                    </span>
                    {
                        subText && (
                            <span className="block text-gray-500 text-theme-xs dark:text-gray-400" title={subText}>
                                {subText}
                            </span>
                        )
                    }
                </div>
            </div>
        </TableCell>
    )
}

export default ImgTextCell;