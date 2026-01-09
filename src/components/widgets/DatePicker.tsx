'use client';

import React from 'react';
import ReactDatePicker, { registerLocale } from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { ru } from 'date-fns/locale';

registerLocale('ru', ru);


interface DatePickerProps {
    selectedDate: Date | null;
    onSelectDate: (date: Date | null) => void;
  }

const DatePicker: React.FC<DatePickerProps> = ({ selectedDate, onSelectDate }) => {
  return (
    <div className="flex flex-col w-full">
      <ReactDatePicker
        selected={selectedDate}
        onChange={(date: Date | null) => onSelectDate(date)}
        dateFormat="dd MMMM yyyy"
        className="w-full p-2 border border-gray-300 rounded text-center"
        locale="ru"
      />
    </div>
  );
};

export default DatePicker;