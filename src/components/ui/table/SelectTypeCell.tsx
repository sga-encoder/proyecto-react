/* eslint-disable no-case-declarations */
/* eslint-disable @typescript-eslint/no-explicit-any */
import TextCell, { type TextCellProps } from "./TextCell";
import ImgTextCell, { type ImgTextCellProps } from "./ImgTextCell";
import MultiImgCell, { type MultiImgCellProps } from "./MultiImgCell";
import StatusCell, { type StatusCellProps } from "./StatusCell";
import DateCell, { type DateCellProps } from "./DateCell";
import BadgeListCell, { type BadgeListCellProps } from "./BadgeListCell";

import { TableCell } from ".";
import Input from "../form/input/InputField";
import TextArea from "../form/input/TextArea";
import Select from "../form/Select";
import { cn } from "../utils/propMapper";

import {
  InputTextCellProps,
  InputNumberCellProps,
  InputTextAreaCellProps,
  InputSelectCellProps,
  CustomCellProps,
} from "../../../models/Components/ui/table/SelectTypeCell";

// Unión de todos los tipos de celdas
type SelectTypeCellProps = (
  | TextCellProps 
  | ImgTextCellProps 
  | MultiImgCellProps 
  | StatusCellProps
  | DateCellProps
  | BadgeListCellProps
  | InputTextCellProps
  | InputNumberCellProps
  | InputTextAreaCellProps
  | InputSelectCellProps
  | CustomCellProps
) & { tag?: "th" | "td" | "div"; children?: React.ReactNode };

const SelectTypeCell = (props: SelectTypeCellProps) => {
  switch (props.type) {
    case "text":
      return <TextCell text={props.text} tag={props.tag}>{props.children}</TextCell>;
    
    case "imgText":
      return (
        <ImgTextCell 
          imgSrc={props.imgSrc} 
          text={props.text} 
          subText={props.subText}
          tag={props.tag}
        >
          {props.children}
        </ImgTextCell>
      );
    
    case "multiImg":
      return <MultiImgCell images={props.images} tag={props.tag}>{props.children}</MultiImgCell>;

    case "status":
      return (
        <StatusCell
            status={props.status}
            statusLogic={props.statusLogic}
            textLogic={props.textLogic}
            text={props.text}
            tag={props.tag}
        >
          {props.children}
        </StatusCell>
      );
    case "date":
        return <DateCell date={props.date} tag={props.tag}>{props.children}</DateCell>;
    
    case "badgeList":
        return <BadgeListCell type="badgeList" list={props.list} maxVisible={props.maxVisible} tag={props.tag}>{props.children}</BadgeListCell>;
    
    case "inputText":
      return (
        <TableCell tag={props.tag} className="px-2 py-1">
          <Input
            type="text"
            value={props.value}
            onChange={(e) => props.onChange(e.target.value)}
            placeholder={props.placeholder}
            disabled={props.disabled}
            className={cn("!h-9 !py-1.5", props.className)}
          />
        </TableCell>
      );

    case "inputNumber":
      return (
        <TableCell tag={props.tag} className="px-2 py-1">
          <Input
            type="number"
            value={props.value}
            onChange={(e) => props.onChange(Number(e.target.value))}
            placeholder={props.placeholder}
            disabled={props.disabled}
            min={props.min}
            max={props.max}
            step={props.step}
            className={cn("!h-9 !py-1.5", props.className)}
          />
        </TableCell>
      );

    case "inputTextArea":
      return (
        <TableCell tag={props.tag} className="px-2 py-1">
          <TextArea
            value={props.value}
            onChange={(val) => props.onChange(val)}
            placeholder={props.placeholder}
            disabled={props.disabled}
            rows={props.rows || 2}
            className={cn("!py-1.5", props.className)}
          />
        </TableCell>
      );

    case "inputSelect":
      return (
        <TableCell tag={props.tag} className="px-2 py-1">
          <Select
            options={props.options}
            value={props.value}
            onChange={(val) => props.onChange(val)}
            placeholder={props.placeholder}
            disabled={props.disabled}
            className={cn("!min-h-9 !py-1.5", props.className)}
          />
        </TableCell>
      );

    case "custom":
      return (
        <TableCell tag={props.tag} className="px-4 py-3">
          {props.content}
        </TableCell>
      );

    default:
      return null;
  }
};

export default SelectTypeCell;