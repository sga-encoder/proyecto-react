import { TableCell } from ".";

export type MultiImgCellProps = {
  type: "multiImg";
  images: string[];
};

const MultiImgCell = ({ images, tag, children }: { images: string[]; tag?: "th" | "td" | "div", children?: React.ReactNode }) => {
    return(
        <TableCell tag={tag} className="relative px-4 py-3 text-gray-500 text-center text-theme-sm dark:text-gray-400">
            <div className="flex -space-x-2">
                {images.map((image, index) => (
                    <div
                        key={index}
                        className="w-6 h-6 overflow-hidden border-2 border-white rounded-full dark:border-gray-900"
                    >
                        <img
                            width={24}
                            height={24}
                            src={image}
                            alt={`Team member ${index + 1}`}
                            className="w-full size-6"
                        />
                    </div>
                ))}
            </div>
            {children}
        </TableCell>
    )
}

export default MultiImgCell;