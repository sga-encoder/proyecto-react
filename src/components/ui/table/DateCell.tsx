import { TableCell } from ".";

export type DateCellProps = {
  type: "date";
  date: string;
};

const DateCell = ({ date, tag }: { date: string; tag?: "th" | "td" | "div" }) => {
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
    <TableCell tag={tag} className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
      {formattedDate}
    </TableCell>
  );
};

export default DateCell;
