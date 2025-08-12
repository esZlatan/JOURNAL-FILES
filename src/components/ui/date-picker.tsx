import * as React from "react"
import { format } from "date-fns"
import { Calendar as CalendarIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

interface DatePickerProps {
  date: Date | undefined
  setDate: (date: Date | undefined) => void
  className?: string
  size?: "default" | "sm"
}

export function DatePicker({ date, setDate, className, size = "default" }: DatePickerProps) {
  // Ensure date is a valid Date object or undefined
  const isValidDate = date instanceof Date && !isNaN(date.getTime());
  const validDate = isValidDate ? date : undefined;
  
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant={"outline"}
          className={cn(
            "w-[240px] justify-start text-left font-normal",
            !validDate && "text-muted-foreground",
            size === "sm" && "h-8 text-xs",
            className
          )}
        >
          <CalendarIcon className="mr-2 h-4 w-4" />
          {validDate ? format(validDate, "PPP") : <span>Pick a date</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="end">
        <Calendar
          mode="single"
          selected={validDate}
          onSelect={setDate}
          initialFocus
        />
      </PopoverContent>
    </Popover>
  )
}