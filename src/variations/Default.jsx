import React from 'react';

const Default = ({ birthdays = [], showTodayLabel = true }) => (
  <ul>
    {birthdays.map((birthday) => {
      const daysUntil = birthday.days_until;

      let relativeDate;

      if (daysUntil === 0) {
        relativeDate = showTodayLabel ? 'Today!' : null;
      } else if (daysUntil < 0) {
        const days = Math.abs(daysUntil);
        relativeDate = `${days} ${days === 1 ? 'day' : 'days'} ago`;
      } else {
        relativeDate = `in ${daysUntil} ${daysUntil === 1 ? 'day' : 'days'}`;
      }

      return (
        <li key={`${birthday.id}-${birthday.date}`}>
          <strong>{birthday.fullname}</strong>
          {' - '}
          {birthday.date}
          {relativeDate && <> ({relativeDate})</>}
        </li>
      );
    })}
  </ul>
);

export default Default;
