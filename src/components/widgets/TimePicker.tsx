import React from 'react';
import RcTimePicker from 'rc-time-picker';
import 'rc-time-picker/assets/index.css';
import moment from 'moment';

interface TimePickerProps {
  selectedTime: string;
  onSelectTime: (time: string) => void;
}

const TimePicker: React.FC<TimePickerProps> = ({ selectedTime, onSelectTime }) => {
  const handleChange = (value: moment.Moment | null) => {
    if (value) {
      onSelectTime(value.format('HH:mm'));
    }
  };

  return (
    <div className="flex flex-col w-full">
      <RcTimePicker
        value={moment(selectedTime, 'HH:mm')}
        onChange={handleChange}
        showSecond={false}
        minuteStep={15}
        use12Hours={false}
        className="w-full p-2 border border-gray-300 rounded text-center"
      />
    </div>
  );
};

export default TimePicker;
