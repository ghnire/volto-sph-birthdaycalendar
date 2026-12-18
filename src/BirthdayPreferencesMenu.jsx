import React from 'react';
import { Link } from 'react-router-dom';

import { Plug } from '@plone/volto/components/manage/Pluggable';
import Icon from '@plone/volto/components/theme/Icon/Icon';
import rightArrowSVG from '@plone/volto/icons/right-key.svg';

const BirthdayPreferencesMenu = () => (
  <Plug pluggable="toolbar-user-menu" id="sph-birthday-preferences">
    <li>
      <Link to="/birthday-preferences">
        Birthday Preferences
        <Icon name={rightArrowSVG} size="24px" />
      </Link>
    </li>
  </Plug>
);

export default BirthdayPreferencesMenu;
