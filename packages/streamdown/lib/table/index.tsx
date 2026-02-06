import type { ComponentProps } from "react";
import { cn } from "../utils";
import { TableCopyDropdown } from "./copy-dropdown";
import { TableDownloadDropdown } from "./download-dropdown";

type TableProps = ComponentProps<"table"> & {
  showControls?: boolean;
  controlPosition?: "top" | "bottom";
};

export const Table = ({
  children,
  className,
  showControls,
  controlPosition,
  ...props
}: TableProps) => {
  const controls = (
    <div className="flex items-center justify-end gap-1">
      <TableCopyDropdown />
      <TableDownloadDropdown />
    </div>
  );

  return (
    <div
      className="my-4 flex flex-col space-y-2"
      data-streamdown="table-wrapper"
    >
      {showControls && controlPosition === "top" ? controls : null}

      <div className="overflow-x-auto overscroll-y-auto">
        <table
          className={cn(
            "w-full border-collapse border border-border",
            className
          )}
          data-streamdown="table"
          {...props}
        >
          {children}
        </table>
      </div>

      {showControls && controlPosition === "bottom" ? controls : null}
    </div>
  );
};
