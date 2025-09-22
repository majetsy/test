import clsx from "clsx";
import { MouseEventHandler } from "react";
import Image from "next/image";

export default function Header(props: {
  backgroundColor: "white" | "primary" | "system";
  image?: {
    src: string;
    onClick: MouseEventHandler;
  };
  title?: string;
}) {
  return (
    <div
      className={clsx("h-14 px-4 items-center flex flex-none w-full", {
        "bg-primary": props.backgroundColor === "primary",
        "bg-white": props.backgroundColor === "white",
        "bg-system": props.backgroundColor === "system",
      })}
    >
      {props.image && (
        <Image
          alt="icon"
          src={props.image.src}
          width={24}
          height={24}
          onClick={props.image.onClick}
        />
      )}
      {props.title && (
        <p
          className={clsx("text-center font-medium text-base w-full", {
            "text-white": props.backgroundColor === "primary",
            "text-primary": props.backgroundColor !== "primary",
          })}
        >
          {props.title}
        </p>
      )}
      {props.image && props.title && <span className="h-6 w-6 flex-none" />}
    </div>
  );
}
