import BirthdayCalendarView from './BirthdayCalendarView';
import BirthdayCalendarEdit from './BirthdayCalendarEdit';
import calendarSVG from '@plone/volto/icons/calendar.svg';
import birthdaysReducer from './reducers/birthdays';

export default function applyConfig(config) {
  config.addonReducers = {
    ...config.addonReducers,
    sphBirthdays: birthdaysReducer,
  };

  config.blocks.blocksConfig.birthdayCalendar = {
    id: 'birthdayCalendar',
    title: 'Birthday Calendar',
    group: 'common',
    icon: calendarSVG,
    view: BirthdayCalendarView,
    edit: BirthdayCalendarEdit,
    restricted: false,
    mostUsed: false,
    sidebarTab: 1,
  };

  return config;
}
