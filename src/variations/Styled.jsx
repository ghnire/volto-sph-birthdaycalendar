import React from 'react';

import './styled.less';

const Styled = ({ birthdays = [], showTodayLabel = true }) => (
  <div className="sph-birthday-styled">
    {birthdays.map((birthday) => {
      const daysUntil = birthday.days_until;

      let relativeDate = '';

      if (daysUntil === 0) {
        relativeDate = showTodayLabel ? 'Today!' : '';
      } else if (daysUntil < 0) {
        const days = Math.abs(daysUntil);
        relativeDate = `${days} ${days === 1 ? 'day' : 'days'} ago`;
      } else {
        relativeDate = `in ${daysUntil} ${daysUntil === 1 ? 'day' : 'days'}`;
      }

      return (
        <div
          className="sph-birthday-styled__item"
          key={`${birthday.id}-${birthday.date}`}
        >
          <div className="sph-birthday-styled__content">
            <strong>{birthday.fullname}</strong>
            <span>{birthday.date}</span>
          </div>

          {relativeDate && (
            <span className="sph-birthday-styled__relative">
              {relativeDate}
            </span>
          )}
        </div>
      );
    })}
  </div>
);

export default Styled;
