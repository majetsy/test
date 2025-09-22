import clsx from "clsx";
import { ButtonHTMLAttributes } from "react";

interface CustomButtonProps {
  theme?: "primary" | "white" | "system" | "red";
  themeDisabled?: "primary" | "white" | "system" | "red";
  disabled?: boolean;
}
type ButtonProps = CustomButtonProps & ButtonHTMLAttributes<HTMLButtonElement>;

const colors = {
  primary: "bg-primary text-white",
  white: "bg-white text-primary",
  system: "bg-system text-primary",
  red: "bg-red text-white",
};

const Button: React.FC<ButtonProps> = ({
  className,
  children,
  disabled,
  themeDisabled,
  theme,
  ...props
}) => {
  return (
    <button
      className={clsx(
        className,
        !className?.includes("h-") && "h-12",
        !className?.includes("w-") && "w-full",
        !className?.includes("rounded-") && "rounded-lg",
        "text-base",
        disabled
          ? colors[themeDisabled ?? "system"] + " pointer-events-none"
          : colors[theme ?? "primary"]
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
