import { useState, useEffect } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { 
  format, addDays, startOfMonth, endOfMonth, subMonths, addMonths, 
  eachDayOfInterval, isSameDay, isWithinInterval, isAfter, 
  getDay, isToday, isBefore, startOfDay
} from 'date-fns';
import { ptBR } from 'date-fns/locale';

import { Button } from '../Button';
import { Popover, PopoverContent, PopoverTrigger } from '../Popover';
import { cn } from '../../utils';
import { Icon } from '../Icon';
import { Label } from '../Label';

const presetMap = {
  today: { label: 'Hoje', range: { from: new Date(), to: new Date() } },
  yesterday: { label: 'Ontem', range: { from: addDays(new Date(), -1), to: addDays(new Date(), -1) } },
  last7Days: { label: 'Últimos 7 dias', range: { from: addDays(new Date(), -6), to: new Date() } },
  last30Days: { label: 'Últimos 30 dias', range: { from: addDays(new Date(), -29), to: new Date() } },
  thisMonth: { label: 'Mês atual', range: { from: startOfMonth(new Date()), to: endOfMonth(new Date()) } },
  lastMonth: { label: 'Mês anterior', range: { from: startOfMonth(subMonths(new Date(), 1)), to: endOfMonth(subMonths(new Date(), 1)) } },
};

const presets = Object.values(presetMap);

export interface DateRange {
  from: Date | undefined;
  to?: Date | undefined;
}

const datePickerRangeTriggerVariants = cva(
  'w-full justify-start text-left font-normal items-center rounded-md border shadow-sm transition-colors focus:ring-1 focus:ring-blue-500 disabled:cursor-not-allowed disabled:bg-gray-100',
  {
    variants: {
      colorScheme: {
        default: 'bg-white hover:bg-gray-50 text-gray-900 border-gray-300 dark:bg-gray-900 dark:text-gray-200 dark:border-gray-700 dark:hover:bg-gray-800',
        outline: 'border border-input shadow-sm hover:bg-accent hover:text-accent-foreground',
        blue: 'dark:border-gray-600 focus:ring-blue-500',
      },
      size: {
        sm: 'h-6 p-2 text-sm',
        md: 'h-8 p-2 text-sm',
        lg: 'h-10 p-2 text-base',
      },
    },
    defaultVariants: {
      colorScheme: 'default',
      size: 'md',
    },
  }
);

export interface DatePickerRangeProps extends VariantProps<typeof datePickerRangeTriggerVariants> {
  label?: string;
  date?: DateRange;
  onDateChange: (date: DateRange | undefined) => void;
  className?: string;
  disabled?: boolean;
}

export const DatePickerRange = ({
  label,
  date: initialDate,
  onDateChange,
  colorScheme,
  size,
  className,
  disabled
}: DatePickerRangeProps) => {

  const date = {
    from: initialDate?.from ? startOfDay(new Date(initialDate.from)) : undefined,
    to: initialDate?.to ? startOfDay(new Date(initialDate.to)) : undefined,
  };

  const [isOpen, setIsOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  useEffect(() => {
    if (initialDate?.from) {
      Promise.resolve().then(() => {
        setCurrentMonth(prevMonth => {
          const leftMonthStart = startOfMonth(prevMonth);
          const rightMonthEnd = endOfMonth(addMonths(prevMonth, 1));

          const isOutsideView =
            isBefore(initialDate.from!, leftMonthStart) ||
            isAfter(initialDate.from!, rightMonthEnd);

          if (isOutsideView) {
            return prevMonth.getTime() !== initialDate.from!.getTime() 
              ? initialDate.from! 
              : prevMonth;
          }
          
          return prevMonth;
        });
      });
    }
  }, [initialDate]);  

  const handleDayClick = (day: Date) => {
    let newRange: DateRange | undefined;
    const isRangeClosed = date?.from && date?.to && !isSameDay(date.from, date.to);

    if (!date?.from || isRangeClosed) {
      newRange = { from: day, to: undefined };
    } else {
      if (isBefore(day, date.from!)) {
        newRange = { from: day, to: date.from };
      } else {
        newRange = { from: date.from, to: day };
      }
    }

    onDateChange(newRange);
  };

  const handlePresetClick = (range: DateRange) => {
    onDateChange(range);
    setCurrentMonth(range.from ?? new Date());
    setIsOpen(false);
  };

  const renderCalendar = (month: Date, side: 'left' | 'right') => {
    const start = startOfMonth(month);
    const end = endOfMonth(month);
    const days = eachDayOfInterval({ start, end });
    const firstDayOfWeek = getDay(start); 
    const weekdays = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

    return (
      <div className={cn("flex flex-col", side === 'right' && "border-l border-gray-100 pl-4 ml-2 dark:border-gray-700")}>
        <div className="flex justify-between items-center mb-4 h-8">
          <div className="w-8">
            {side === 'left' && (
              <Button
                colorScheme="ghost"
                size="icon"
                className="h-7 w-7"
                onClick={(e) => { e.preventDefault(); setCurrentMonth(subMonths(currentMonth, 1)); }}
              >
                <Icon icon="chevronLeft" className="w-4 h-4" />
              </Button>
            )}
          </div>

          <div className="text-sm font-semibold capitalize text-gray-700 dark:text-gray-200">
            {format(month, 'MMMM yyyy', { locale: ptBR })}
          </div>

          <div className="w-8 flex justify-end">
            {side === 'right' && (
              <Button
                colorScheme="ghost"
                size="icon"
                className="h-7 w-7"
                onClick={(e) => { e.preventDefault(); setCurrentMonth(addMonths(currentMonth, 1)); }}
              >
                <Icon icon="chevronRight" className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center text-xs text-gray-400 mb-2">
          {weekdays.map((wd, i) => (
            <div key={i}>{wd}</div>
          ))}
        </div>
        
        <div className="grid grid-cols-7 gap-y-1 gap-x-0">
          {Array.from({ length: firstDayOfWeek }).map((_, i) => (
            <div key={`empty-${i}`} />
          ))}

          {days.map((day) => {
            const isStart = date?.from && isSameDay(day, date.from);
            const isEnd = date?.to && isSameDay(day, date.to);
            const isRangeSameDay = isStart && isEnd;
            const isSelected = isStart || isEnd;
            
            let isInRange = false;
            if (date?.from && date?.to) {
                const startRange = isBefore(date.from, date.to) ? date.from : date.to;
                const endRange = isAfter(date.to, date.from) ? date.to : date.from;
                isInRange = isWithinInterval(day, { start: startRange, end: endRange });
            }

            const isCurrentDay = isToday(day);

            return (
              <div 
                key={day.toString()} 
                className={cn(
                    "p-0 relative flex items-center justify-center",
                    isInRange && !isStart && !isEnd && "bg-blue-50 dark:bg-blue-900/20",
                    (isStart && date?.to && !isRangeSameDay) && "bg-gradient-to-r from-transparent to-blue-50 dark:to-blue-900/20 rounded-l-md",
                    (isEnd && date?.from && !isRangeSameDay) && "bg-gradient-to-l from-transparent to-blue-50 dark:to-blue-900/20 rounded-r-md"
                )}>              
                  <Button
                    colorScheme="ghost"
                    size="icon"
                    className={cn(
                      'h-8 w-8 p-0 text-sm font-normal relative z-10 transition-all rounded-md',
                      isSelected && 'bg-blue-600 text-white hover:bg-blue-700 hover:white shadow-sm',
                      isCurrentDay && !isSelected && 'text-blue-600 font-bold border border-blue-200',
                      !isSelected && !isInRange && 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300',
                      isInRange && !isSelected && 'rounded-none hover:bg-blue-100 text-gray-900 dark:text-gray-100'
                    )}
                    onClick={() => handleDayClick(day)}
                  >
                    {format(day, 'd')}
                  </Button>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className={cn('w-full', className)}>
      {label && (
        <Label className="dark:text-gray-300">
          {label}
        </Label>
      )}
      <Popover open={isOpen} onOpenChange={(open) => !disabled && setIsOpen(open)}>
        <PopoverTrigger asChild>
          <div className={cn("relative w-full", disabled && "cursor-not-allowed opacity-70")}>
            <Button
              disabled={disabled}
              className={cn(
                datePickerRangeTriggerVariants({ colorScheme, size }),
                !date && 'text-muted-foreground', 
                disabled && "pointer-events-none"
              )}
            >            
              {<span> {date.from ? format(date.from, 'dd/MM/yyyy') : 'dd/mm/aaaa'} - {date.to ? format(date.to, 'dd/MM/yyyy') : 'dd/mm/aaaa'} </span>
              }
            </Button>
            <div 
              className="absolute inset-y-0 right-0 flex items-center px-3 cursor-pointer text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors">
              <Icon icon="calendar" className="h-5 w-5 text-gray-400" />
            </div>
          </div>
        </PopoverTrigger>
        
        <PopoverContent 
          className="w-auto p-0 border-gray-200 dark:border-gray-700 shadow-xl" 
          align="start"
        >
          <div className="flex bg-white dark:bg-gray-800 rounded-md">
            
            <div className="flex flex-col py-4 space-y-1 border-r border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-900/50 min-w-35">
              <span className="text-xs mb-4 font-semibold text-gray-500 px-2 uppercase tracking-wider">Períodos</span>
              {presets.map(({ label, range }) => (
                <Button 
                  key={label} 
                  colorScheme="ghost" 
                  className="justify-start text-xs h-7 px-4 font-normal text-gray-600 dark:text-gray-300 hover:text-blue-600 hover:bg-white dark:hover:bg-gray-800" 
                  onClick={() => handlePresetClick(range)}
                >
                  {label}
                </Button>
              ))}
            </div>
            
            <div className="flex p-2 gap-2">
              <div className="w-auto">
                {renderCalendar(currentMonth, 'left')}
              </div>
              <div className="w-auto">
                {renderCalendar(addMonths(currentMonth, 1), 'right')}
              </div>
            </div>

          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};