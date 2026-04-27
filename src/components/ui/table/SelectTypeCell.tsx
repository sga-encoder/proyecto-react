/* eslint-disable no-case-declarations */
import TextCell, { type TextCellProps } from "./TextCell";
import ImgTextCell, { type ImgTextCellProps } from "./ImgTextCell";
import MultiImgCell, { type MultiImgCellProps } from "./MultiImgCell";
import StatusCell, { type StatusCellProps } from "./StatusCell";
import DateCell, { type DateCellProps } from "./DateCell";




// Unión de todos los tipos
type SelectTypeCellProps = (
  | TextCellProps 
  | ImgTextCellProps 
  | MultiImgCellProps 
  | StatusCellProps
  | DateCellProps
) & { tag?: "th" | "td" | "div" };

const SelectTypeCell = (props: SelectTypeCellProps) => {
  switch (props.type) {
    case "text":
      return <TextCell text={props.text} tag={props.tag} />;
    
    case "imgText":
      return (
        <ImgTextCell 
          imgSrc={props.imgSrc} 
          text={props.text} 
          subText={props.subText} 
          tag={props.tag}
        />
      );
    
    case "multiImg":
      return <MultiImgCell images={props.images} tag={props.tag} />;
    
    case "status":
      return (
        <StatusCell 
          status={props.status} 
          text={props.text} 
          textLogic={props.textLogic}
          statusLogic={props.statusLogic} 
          tag={props.tag}
        />
      );

    case "date":
      return <DateCell date={props.date} tag={props.tag} />;
    
    default:
      const exhaustiveCheck: never = props;
      return exhaustiveCheck;
  }
};

export default SelectTypeCell;