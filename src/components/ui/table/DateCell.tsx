import { TableCell } from ".";

export type DateCellProps = {
  type: "date";
  date: string;
};

const DateCell = ({ date, tag, children }: { date: string; tag?: "th" | "td" | "div", children?: React.ReactNode }) => {
  // Intentar formatear la fecha, si falla mostrar el valor original
  let formattedDate = date;
  try {
    const d = new Date(date);
    if (!isNaN(d.getTime())) {
      formattedDate = new Intl.DateTimeFormat("es-ES", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        // hour: "2-digit", // Opcional: incluir hora
        // minute: "2-digit",
      }).format(d);
    }
  } catch (e) {
    console.error("Error formatting date:", e);
  }

  return (
    <TableCell tag={tag} className="relative px-4 py-3 text-gray-500 text-left text-theme-sm dark:text-gray-400">
      <div className="flex items-center justify-start gap-2">
        <div title={formattedDate}>
          {formattedDate}
        </div>
      </div>
      {children}
    </TableCell>
  );
};

export default DateCell;
