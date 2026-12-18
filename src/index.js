import BirthdayCalendarView from './BirthdayCalendarView';
import BirthdayCalendarEdit from './BirthdayCalendarEdit';
import calendarSVG from '@plone/volto/icons/calendar.svg';
import birthdaysReducer from './reducers/birthdays';
import BirthdayPreferencesMenu from './BirthdayPreferencesMenu';
import BirthdayPreferences from './BirthdayPreferences';
import birthdayPreferencesReducer from './reducers/birthdayPreferences';
import DefaultBirthdayVariation from './variations/Default';
import StyledBirthdayVariation from './variations/Styled';
import CelebrationBirthdayVariation from './variations/Celebration';
import BirthdayColorWidget from './widgets/BirthdayColorWidget';

export default function applyConfig(config) {
  config.addonReducers = {
    ...config.addonReducers,
    sphBirthdays: birthdaysReducer,
    sphBirthdayPreferences: birthdayPreferencesReducer,
  };
  config.widgets = {
    ...config.widgets,
    widget: {
      ...config.widgets?.widget,
      sphBirthdayColor: BirthdayColorWidget,
    },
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
    variations: [
      {
        id: 'default',
        title: 'Default',
        isDefault: true,
        template: DefaultBirthdayVariation,
      },
      {
        id: 'styled',
        title: 'Styled',
        template: StyledBirthdayVariation,
      },
      {
        id: 'celebration',
        title: 'Celebration',
        template: CelebrationBirthdayVariation,
      },
    ],
  };

  // Allow Birthday Calendar blocks inside Volto Grid blocks.
  const gridConfig = config.blocks.blocksConfig.gridBlock;

  if (gridConfig) {
    gridConfig.allowedBlocks = [
      ...new Set([...(gridConfig.allowedBlocks || []), 'birthdayCalendar']),
    ];

    // Grid maintains its own nested block configuration.
    gridConfig.blocksConfig = {
      ...gridConfig.blocksConfig,
      birthdayCalendar: config.blocks.blocksConfig.birthdayCalendar,
    };
  }

  config.settings.appExtras = [
    ...(config.settings.appExtras || []),
    {
      match: '/',
      component: BirthdayPreferencesMenu,
    },
  ];

  config.addonRoutes = [
    ...(config.addonRoutes || []),
    {
      path: '/birthday-preferences',
      component: BirthdayPreferences,
      exact: true,
    },
  ];

  return config;
}
