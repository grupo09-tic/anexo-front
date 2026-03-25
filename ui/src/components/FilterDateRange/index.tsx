import React from 'react';
import { formatDateForApi } from '@front-end/common';
import { DatePickerRange } from '@front-end/ui';

interface FilterDateRangeProps<FilterType> {
  label: string;
  fromKey: keyof FilterType;
  toKey: keyof FilterType;
  filters: FilterType;
  setFilters: React.Dispatch<React.SetStateAction<FilterType>>;
  className?: string;
  disabled?: boolean;
}

export const FilterDateRange = <FilterType extends object>({
  label,
  fromKey,
  toKey,
  filters,
  setFilters,
  className,
  disabled
}: FilterDateRangeProps<FilterType>) => {

  const parseToDate = (value: unknown): Date | undefined => {
    if (!value) return undefined;
    if (value instanceof Date) return value;

    if (typeof value === 'string' && value.includes('-')) {
      const datePart = value.substring(0, 10); 
      const dateWithTimezone = `${datePart}T00:00:00-03:00`;
      const parsedDate = new Date(dateWithTimezone);
      return isNaN(parsedDate.getTime()) ? undefined : parsedDate;
    }

    return undefined;
  };

  const handleDateChange = (range: { from?: Date; to?: Date } | undefined) => {
    setFilters((previousFilters) => {
      if (!range) {
        return {
          ...previousFilters,
          [fromKey]: undefined,
          [toKey]: undefined,
        };
      }

      const oldFromStr = previousFilters[fromKey] ? String(previousFilters[fromKey]) : undefined;
      const oldToStr = previousFilters[toKey] ? String(previousFilters[toKey]) : undefined;

      const oldFromDate = oldFromStr ? parseToDate(oldFromStr) : undefined;
      const oldToDate = oldToStr ? parseToDate(oldToStr) : undefined;

      let newFrom = range.from;
      let newTo = range.to;

      if (oldFromDate && oldToDate && newFrom && !newTo) {
        const clickedDate = newFrom;

        const clickedTime = new Date(clickedDate).setHours(0, 0, 0, 0);
        const oldFromTime = new Date(oldFromDate).setHours(0, 0, 0, 0);
        const oldToTime = new Date(oldToDate).setHours(0, 0, 0, 0);

        if (clickedTime < oldFromTime) {
          // Cenário 1: Clicou antes do início -> Expande o início para trás, mantém o fim
          newFrom = clickedDate;
          newTo = oldToDate;
        } else if (clickedTime > oldToTime) {
          // Cenário 2: Clicou depois do fim -> Expande o fim para frente, mantém o início
          newFrom = oldFromDate;
          newTo = clickedDate;
        } else {
          // Cenário 3: Clicou no meio -> Insere a data clicada como início e mantém a data final
          newFrom = clickedDate;
          newTo = oldToDate;
        }
      }

      return {
        ...previousFilters,
        [fromKey]: newFrom ? formatDateForApi(newFrom) : undefined,
        [toKey]: newTo ? formatDateForApi(newTo) : undefined,
      };
    });
  };

  return (
    <DatePickerRange
      label={label}
      className={className}
      disabled={disabled}
      date={{
        from: parseToDate(filters[fromKey]),
        to: parseToDate(filters[toKey])
      }}
      onDateChange={handleDateChange}
    />
  );
};