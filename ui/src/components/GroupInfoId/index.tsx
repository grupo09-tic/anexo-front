import { formatDateTimeSeconds } from "@front-end/common";
import { cn } from "../../utils";
import { Icon } from "../Icon";

export interface GroupInfoIdProps {
  id: bigint | string | number;
  createdAt: Date;
  updatedAt?: Date | null; 
  onLogClick?: () => void;
  className?: string;
}

export const GroupInfoId = ({
  id,
  createdAt,
  updatedAt,
  onLogClick,
  className,
}: GroupInfoIdProps) => {
  return (
    <div
      className={cn(
        "flex w-full items-center justify-end gap-x-3 mt-0 pt-0 mb-1 border-b-2 pb-1 text-[11px] text-slate-400 dark:text-slate-500",
        className
      )}
    >
      <div className="flex items-center gap-x-2 select-text">
        <span className="font-medium text-slate-500 dark:text-slate-400">
          Código: {id}
        </span>
      
        <span className="h-3 w-px bg-slate-200 dark:bg-slate-800" />
        <Icon icon={"calendar"} size={"sm"} /><span>{formatDateTimeSeconds(createdAt)}</span>

        {updatedAt && (
          <>
            <span className="h-3 w-px bg-slate-200 dark:bg-slate-800" />
            <Icon icon={"edit"} size={"sm"} />
            <span>{formatDateTimeSeconds(updatedAt)}</span>
          </>
        )}
      </div>

      {onLogClick && (
        <>
          <span className="h-3 w-px bg-slate-200 dark:bg-slate-800" />
          <button
            type="button"
            onClick={onLogClick}
            className="group flex items-center gap-1 hover:text-blue-600 dark:hover:text-blue-400 transition-colors focus:outline-none"
            title="Exibir Log"
          >
            <Icon icon={"log"} size={"sm"} />
            <span>Log</span>
          </button>
        </>
      )}
    </div>
  );
};