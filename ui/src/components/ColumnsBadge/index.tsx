import { Badge, BadgeProps } from "../Badge"; 
import { formatDate } from "@front-end/common";

type BadgeColorScheme = BadgeProps['colorScheme'];

interface BadgeConfig {
  label: string;
  color: BadgeColorScheme;
}

interface ColumnBadgeProps {
  value: string | number | Date | null | undefined;
  mapping?: Record<string | number, BadgeConfig>;
  isDate?: boolean;
  dateValidColor?: BadgeColorScheme;
  emptyText?: string;
}

export function ColumnBadge({ 
  value, 
  mapping, 
  isDate, 
  dateValidColor = "green",
  emptyText = "-"
}: ColumnBadgeProps) {
  
  if (value === null || value === undefined || value === "") {
    return <Badge colorScheme="gray">{emptyText}</Badge>;
  }

  if (isDate) {
    let normalizedDate = new Date(value);
    
    if (typeof value === 'string' && value.includes('T')) {
      const localString = value.substring(0, 10) + 'T00:00:00';
      normalizedDate = new Date(localString);
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0); 
    
    const isExpired = normalizedDate < today;

    return (
      <Badge colorScheme={isExpired ? "red" : dateValidColor}>
        {formatDate(normalizedDate)}
      </Badge>
    );
  }

  if (mapping) {
    const config = mapping[String(value)];
    if (config) {
      return <Badge colorScheme={config.color}>{config.label}</Badge>;
    }
  }

  return <Badge colorScheme="gray">{String(value)}</Badge>;
}