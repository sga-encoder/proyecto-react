import {
  TableCell,
} from ".";

export type ImgTextCellProps = {
  type: "imgText";
  imgSrc: string;
  text: string;
  subText?: string;
};

const ImgTextCell = ({ imgSrc, text, subText }: { imgSrc: string; text: string; subText?: string }) => {
    return (
        <TableCell className="px-5 py-4 sm:px-6 text-start">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 overflow-hidden rounded-full">
                    <img
                    width={40}
                    height={40}
                    src={imgSrc}
                    alt={text}
                    />
                </div>
                <div>
                    <span className="block font-medium text-gray-800 text-theme-sm dark:text-white/90">
                        {text}
                    </span>
                    {
                        subText && (
                            <span className="block text-gray-500 text-theme-xs dark:text-gray-400">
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