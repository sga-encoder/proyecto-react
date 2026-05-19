import { useMemo } from "react";
import { createAvatar } from "@dicebear/core";
import { shapes } from "@dicebear/collection";
import { ShapeAvatarProps } from "../../models/Components/common/ShapeAvatar";
import Box from "../ui/layout/Box";

export default function ShapeAvatar(props: ShapeAvatarProps) {
  const { seed, size = 128, mode, className, ...rest } = props;

  const avatar = useMemo(() => {
    if (mode === "subject") {
      return createAvatar(shapes, {
        seed,
        size,
        shape1: ["rectangle"],
        shape2: ["ellipse"],
        shape3: ["polygonFilled"],
        shape1Color: ["0a5b83"], // Dark Blue
        shape2Color: ["69d2e7"], // Cyan
        shape3Color: ["f1f4dc"], // Cream
        backgroundColor: ["1c799f"], // Medium Blue
      }).toDataUri();
    }

    if (mode === "career") {
      return createAvatar(shapes, {
        seed,
        size,
        shape1: ["rectangle"],
        shape2: ["polygon"],
        shape3: ["ellipse"],
        shape1Color: ["ea580c"], // Deep Orange
        shape2Color: ["f97316"], // Orange
        shape3Color: ["ffedd5"], // Light Peach
        backgroundColor: ["431407"], // Deep Auburn
      }).toDataUri();
    }

    if (mode === "rubric") {
      return createAvatar(shapes, {
        seed,
        size,
        shape1: ["polygon"],
        shape2: ["rectangle"],
        shape3: ["ellipse"],
        shape1Color: ["059669"], // Emerald
        shape2Color: ["34d399"], // Medium Green
        shape3Color: ["d1fae5"], // Light Mint
        backgroundColor: ["064e3b"], // Deep Green
      }).toDataUri();
    }

    if (mode === "group") {
      return createAvatar(shapes, {
        seed,
        size,
        shape1: ["line"],
        shape2: ["ellipse"],
        shape3: ["polygonFilled"],
        shape1Color: ["6366f1"], // Indigo
        shape2Color: ["a855f7"], // Purple
        shape3Color: ["f3e8ff"], // Light Purple
        backgroundColor: ["3b0764"], // Deep Violet
      }).toDataUri();
    }

    if (mode === "evaluation") {
      return createAvatar(shapes, {
        seed,
        size,
        shape1: ["polygon"],
        shape2: ["ellipse"],
        shape3: ["rectangle"],
        shape1Color: ["7c3aed"], // Violet
        shape2Color: ["ec4899"], // Pink
        shape3Color: ["fce7f3"], // Light Pink
        backgroundColor: ["4c1d95"], // Deep Violet
      }).toDataUri();
    }

    // Fallback
    return createAvatar(shapes, {
      seed,
      size,
    }).toDataUri();
  }, [seed, size, mode]);

  return (
    <Box 
      as="img"
      src={avatar} 
      alt={`${mode} avatar`} 
      objectFit="cover"
      w={props.w || "full"}
      h={props.h || "full"}
      className={className}
      {...rest}
    />
  );
}
