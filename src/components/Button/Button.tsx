import { type ButtonHTMLAttributes, type ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

const Button = ({ children, ...props }: ButtonProps) => {
  return (
    <button
     
      className="bg-[#69dbac] rounded-3xl px-11 py-9 text-amber-50"
       {...props}
    >
      <span className="font-bold uppercase">{children}</span>
    </button>
  );
};

export default Button;
