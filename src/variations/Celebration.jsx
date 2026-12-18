import React from 'react';

import Styled from './Styled';
import './celebration.less';
import birthdayCake from './assets/birthday-cake.png';

const Celebration = ({
  title = 'Birthdays',
  birthdays = [],
  showTodayLabel = true,
}) => (
  <div className="sph-birthday-celebration">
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
      <Styled birthdays={birthdays} showTodayLabel={showTodayLabel} />
    </div>
  </div>
);

export default Celebration;
