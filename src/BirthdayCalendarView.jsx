import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { getBirthdays } from './actions/birthdays';
import Default from './variations/Default';
import Styled from './variations/Styled';
import Celebration from './variations/Celebration';

const BirthdayCalendarView = ({ data = {} }) => {
  const dispatch = useDispatch();

  const title = data.title ?? 'Birthdays';
  const pastDays = data.pastDays ?? 7;
  const futureDays = data.futureDays ?? 14;
  const showTodayLabel = data.showTodayLabel ?? true;
  const emptyMessage = data.emptyMessage ?? 'No cake for you!';
  const variation = data.variation ?? 'default';

  const BirthdayList =
    {
      default: Default,
      styled: Styled,
      celebration: Celebration,
    }[variation] ?? Default;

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
      {variation !== 'celebration' && <h3>{title}</h3>}

      {loading && <p>Loading birthdays...</p>}

      {error && <p role="alert">Unable to load birthdays.</p>}

      {loaded &&
        !loading &&
        !error &&
        (variation === 'celebration' ? (
          <BirthdayList
            title={title}
            birthdays={birthdays}
            showTodayLabel={showTodayLabel}
            emptyMessage={emptyMessage}
            headerBackgroundColor={data.headerBackgroundColor}
            headerFontColor={data.headerFontColor}
            cardBorderColor={data.cardBorderColor}
            cardBackgroundColor={data.cardBackgroundColor}
            cardFontColor={data.cardFontColor}
          />
        ) : birthdays.length === 0 ? (
          <p>{emptyMessage}</p>
        ) : (
          <BirthdayList
            title={title}
            birthdays={birthdays}
            showTodayLabel={showTodayLabel}
          />
        ))}
    </div>
  );
};

export default BirthdayCalendarView;
