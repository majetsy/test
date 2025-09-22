import React, { HTMLAttributes } from "react";
import { ANIMATION_SERVICE } from "@/lib/service";
import clsx from "clsx";
import Loader from "@/ui/components/loader";
import { useAppContext } from "@/lib/context/app.context";

interface TransitionProps {
  loading?: boolean;
  color?: "primary" | "system" | "white";
}

type DivProps = TransitionProps & HTMLAttributes<HTMLDivElement>;

const Transition: React.FC<DivProps> = ({
  children,
  className,
  loading,
  color,
  ...props
}) => {
  const { paths } = useAppContext();
  return (
    <div
      className={clsx(
        className + " transition " + ANIMATION_SERVICE.animate(paths),
        {
          "flex flex-col items-center justify-center":
            loading !== undefined && loading === true,
          "bg-primary": loading === true && color === "primary",
          "bg-white": loading === true && color === "white",
          "bg-system": loading === true && color === "system",
        }
      )}
      {...props}
    >
      {loading === undefined ? (
        children
      ) : loading === true ? (
        <div className="w-full h-full flex items-center justify-center">
          <Loader status="loading" className="w-[80px] h-[80px]" />
        </div>
      ) : (
        children
      )}
    </div>
  );
};

export default Transition;
