import React from 'react';

import Styled from './Styled';
import './celebration.less';
import birthdayCake from './assets/birthday-cake.png';

const validColor = (value) =>
  typeof value === 'string' && /^#[0-9a-fA-F]{6}$/.test(value)
    ? value
    : undefined;

const Celebration = ({
  title = 'Birthdays',
  birthdays = [],
  showTodayLabel = true,
  emptyMessage = 'No cake for you!',
  headerBackgroundColor,
  headerFontColor,
  cardBorderColor,
  cardBackgroundColor,
  cardFontColor,
}) => {
  const colors = {
    '--sph-celebration-header-bg': validColor(headerBackgroundColor),
    '--sph-celebration-header-text': validColor(headerFontColor),
    '--sph-birthday-accent': validColor(cardBorderColor),
    '--sph-birthday-background': validColor(cardBackgroundColor),
    '--sph-birthday-text': validColor(cardFontColor),
  };

  return (
    <div className="sph-birthday-celebration" style={colors}>
      <div className="sph-birthday-celebration__header">
        <img
          src={birthdayCake}
          alt=""
          aria-hidden="true"
          className="sph-birthday-celebration__icon"
        />
        <h3>{title}</h3>
      </div>

      <div className="sph-birthday-celebration__body">
        {birthdays.length > 0 ? (
          <Styled birthdays={birthdays} showTodayLabel={showTodayLabel} />
        ) : (
          <p className="sph-birthday-celebration__empty">{emptyMessage}</p>
        )}
      </div>
    </div>
  );
};

export default Celebration;
