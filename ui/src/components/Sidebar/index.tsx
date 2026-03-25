import React, { Fragment, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { cn } from "../../utils";
import { Icon, type StandardIconName } from "../Icon";
import { useLayout } from "../../contexts/LayoutContext";
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "../Tooltip";

export interface NavItem {
  href?: string;
  label: string;
  icon: StandardIconName;
  children?: NavSubItem[];
}

export interface NavSubItem {
  href: string;
  label: string;
  icon: StandardIconName;
}

export interface SidebarProps {
  navItems: NavItem[];
  className?: string;
}

export const Sidebar = ({ navItems, className }: SidebarProps) => {
  const { isSidebarCollapsed, setIsSidebarCollapsed } = useLayout();

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setIsSidebarCollapsed(true);
      } else {
        setIsSidebarCollapsed(false);
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, [setIsSidebarCollapsed]);

  const renderNavLink = (item: NavItem | NavSubItem, isChild = false) => {
    const content = (
      <NavLink
        to={item.href || "#"}
        end
        className={({ isActive }) =>
          cn(
            "relative flex items-center py-3 transition-all duration-200 group",
            "text-slate-500 hover:text-slate-900 hover:bg-slate-100",
            "dark:text-slate-400 dark:hover:text-white dark:hover:bg-white/5",
            isSidebarCollapsed && "justify-center px-0",
            isChild ? "pl-6 pr-6" : "px-6",
            isActive && [
              "active",
              "bg-blue-50 text-blue-600",
              "dark:bg-blue-500/10 dark:text-blue-400",
              "before:absolute before:left-0 before:top-0 before:h-full before:w-1 before:bg-blue-600 dark:before:bg-blue-500 before:content-['']"],
          )
        }
      >
        <Icon
          icon={item.icon}
          className={cn(
            "h-5 w-5 flex-shrink-0 transition-colors",
            "group-[.active]:text-blue-600 dark:group-[.active]:text-blue-400"
          )}
        />
        {!isSidebarCollapsed && (
          <span className="ml-4 font-medium text-sm transition-colors">
            {item.label}
          </span>
        )}
      </NavLink>
    );

    if (isSidebarCollapsed) {
      return (
        <Tooltip key={item.label} delayDuration={0}>
          <TooltipTrigger asChild>
             <div className="w-full flex justify-center">
                {content}
             </div>
          </TooltipTrigger>
          <TooltipContent
            side="right"
            sideOffset={16}            
            className="bg-slate-800 text-white border-none font-medium shadow-md"
          >
            {item.label}
          </TooltipContent>
        </Tooltip>
      );
    }

    return content;
  };

  return (
    <TooltipProvider delayDuration={0}>
      <aside
        className={cn(
          "flex flex-col h-full transition-all duration-300 ease-in-out",
          "bg-white border-r border-slate-200",
          "dark:bg-slate-950 dark:border-white/5",
          isSidebarCollapsed ? "w-20" : "w-60",
          className,
        )}
      >
        <nav className="flex-1 overflow-y-auto mt-4 pb-4 custom-scrollbar">
          <ul>
            {navItems.map((item) => {
              if (item.children) {
                return (
                  <Fragment key={item.label}>
                    {!isSidebarCollapsed && (
                      <li className="px-6 pb-2">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                          {item.label}
                        </span>
                      </li>
                    )}

                    {item.children.map((child) => (
                      <li key={child.href}>
                        {renderNavLink(child, true)}
                      </li>
                    ))}
                  </Fragment>
                );
              }
              return (
                <li key={item.href || item.label}>
                  {renderNavLink(item)}
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
    </TooltipProvider>
  );
};