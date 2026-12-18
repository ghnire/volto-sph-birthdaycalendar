import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { getBirthdays } from './actions/birthdays';

const BirthdayCalendarView = ({ data = {} }) => {
  const dispatch = useDispatch();

  const title = data.title ?? 'Birthdays';
  const pastDays = data.pastDays ?? 7;
  const futureDays = data.futureDays ?? 14;
  const showTodayLabel = data.showTodayLabel ?? true;

  const queryKey = `${pastDays}:${futureDays}`;

  const query = useSelector((state) => state.sphBirthdays?.queries?.[queryKey]);

  useEffect(() => {
    dispatch(getBirthdays(pastDays, futureDays));
  }, [dispatch, pastDays, futureDays]);

  const loading = query?.loading ?? false;
  const loaded = query?.loaded ?? false;
  const error = query?.error ?? null;
  const birthdays = query?.data?.birthdays ?? [];

  return (
    <div className="birthday-calendar">
      <h3>{title}</h3>

      {loading && <p>Loading birthdays...</p>}

      {error && <p role="alert">Unable to load birthdays.</p>}

      {loaded && !loading && birthdays.length === 0 && <p>No cake for you!</p>}

      {loaded && !loading && birthdays.length > 0 && (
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
              relativeDate = `in ${daysUntil} ${
                daysUntil === 1 ? 'day' : 'days'
              }`;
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
      )}
    </div>
  );
};

export default BirthdayCalendarView;
