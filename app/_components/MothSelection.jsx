"use client"
import React, { useState, useEffect } from 'react'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Button } from '@/components/ui/button'
import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react'
import { addMonths, subMonths, isSameMonth } from 'date-fns'
import { format } from 'date-fns'
import { Calendar } from "@/components/ui/calendar"

const MonthSelection = ({ selectedMonth, initialMonth }) => {
  const today = new Date();
  const [month, setMonth] = useState(initialMonth || addMonths(today, 1));
  
  // Update internal state if initialMonth changes from parent
  useEffect(() => {
    if (initialMonth && !isSameMonth(month, initialMonth)) {
      setMonth(initialMonth);
    }
  }, [initialMonth]);

  const handleMonthChange = (newMonth) => {
    setMonth(newMonth);
    selectedMonth?.(newMonth); // Only call if selectedMonth is provided
  };

  const navigateMonth = (direction) => {
    const newMonth = direction === 'prev' 
      ? subMonths(month, 1) 
      : addMonths(month, 1);
    handleMonthChange(newMonth);
  };

  return (
    <div className="flex items-center gap-2">
      <Button 
        variant="ghost" 
        size="icon" 
        onClick={() => navigateMonth('prev')}
        className="h-8 w-8"
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>
      
      <Popover>
        <PopoverTrigger asChild>
          <Button 
            variant="outline" 
            className="flex gap-2 items-center text-slate-500 min-w-[150px] justify-center"
          >
            <CalendarDays className="h-4 w-4" />
            {format(month, "MM/yyyy")}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0">
          <Calendar
            mode="single"
            month={month}
            onMonthChange={handleMonthChange}
            className="border rounded-md"
            disabled={(date) => 
              date < subMonths(today, 1) || 
              date > addMonths(today, 12)
            }
          />
        </PopoverContent>
      </Popover>

      <Button 
        variant="ghost" 
        size="icon" 
        onClick={() => navigateMonth('next')}
        className="h-8 w-8"
      >
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  )
}

export default MonthSelection