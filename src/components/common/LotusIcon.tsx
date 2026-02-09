import type { SVGProps } from "react";

export function LotusIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M8.5 18a3.5 3.5 0 0 1-3.5-3.5C5 12.7 6.3 11 8 9c1.7-2 3.2-3.5 4-5 .8 1.5 2.3 3 4 5 1.7 2 3 3.7 3 5.5a3.5 3.5 0 0 1-3.5 3.5h-7Z" />
      <path d="M2 16h20" />
      <path d="M12 9v13" />
    </svg>
  );
}
