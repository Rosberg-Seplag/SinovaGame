/** Botão mínimo reutilizável. Estilização real fica para a fase de UI. */

import { ButtonHTMLAttributes } from "react";

export function Button({
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`rounded border border-current px-4 py-2 text-left disabled:opacity-50 ${className}`}
      {...props}
    />
  );
}
