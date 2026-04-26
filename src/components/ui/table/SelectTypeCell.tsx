/* eslint-disable no-case-declarations */
import TextCell, { type TextCellProps } from "./TextCell";
import ImgTextCell, { type ImgTextCellProps } from "./ImgTextCell";
import MultiImgCell, { type MultiImgCellProps } from "./MultiImgCell";
import StatusCell, { type StatusCellProps } from "./StatusCell";




// Unión de todos los tipos
type SelectTypeCellProps = 
  | TextCellProps 
  | ImgTextCellProps 
  | MultiImgCellProps 
  | StatusCellProps;

const SelectTypeCell = (props: SelectTypeCellProps) => {
  switch (props.type) {
    case "text":
      return <TextCell text={props.text} />;
    
    case "imgText":
      return (
        <ImgTextCell 
          imgSrc={props.imgSrc} 
          text={props.text} 
          subText={props.subText} 
        />
      );
    
    case "multiImg":
      return <MultiImgCell images={props.images} />;
    
    case "status":
      return (
        <StatusCell 
          status={props.status} 
          text={props.text} 
          statusLogic={props.statusLogic} 
        />
      );
    
    default:
      const exhaustiveCheck: never = props;
      return exhaustiveCheck;
  }
};

export default SelectTypeCell;