/* eslint-disable no-case-declarations */
import TextCell, { type TextCellProps } from "./TextCell";
import ImgTextCell, { type ImgTextCellProps } from "./ImgTextCell";
import MultiImgCell, { type MultiImgCellProps } from "./MultiImgCell";
import StatusCell, { type StatusCellProps } from "./StatusCell";
import DateCell, { type DateCellProps } from "./DateCell";
import BadgeListCell, { type BadgeListCellProps } from "./BadgeListCell";




// Unión de todos los tipos
type SelectTypeCellProps = (
  | TextCellProps 
  | ImgTextCellProps 
  | MultiImgCellProps 
  | StatusCellProps
  | DateCellProps
  | BadgeListCellProps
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
    
    default:
      return null;
  }
};

export default SelectTypeCell;