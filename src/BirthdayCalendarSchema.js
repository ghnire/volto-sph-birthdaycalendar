const BirthdayCalendarSchema = ({ data = {} } = {}) => ({
  title: 'Birthday Calendar',

  fieldsets: [
    {
      id: 'default',
      title: 'Default',
      fields: [
        'title',
        'pastDays',
        'futureDays',
        'showTodayLabel',
        'emptyMessage',
        'variation',
      ],
    },
    ...(data.variation === 'celebration'
      ? [
          {
            id: 'celebrationColors',
            title: 'Celebration Colors',
            fields: [
              'headerBackgroundColor',
              'headerFontColor',
              'cardBorderColor',
              'cardBackgroundColor',
              'cardFontColor',
            ],
          },
        ]
      : []),
  ],

  properties: {
    title: {
      title: 'Title',
      type: 'string',
      default: 'Birthdays',
    },

    variation: {
      title: 'Style',
      description: 'Choose the visual appearance of the birthday calendar.',
      type: 'string',
      choices: [
        ['default', 'Default'],
        ['styled', 'Styled'],
        ['celebration', 'Celebration'],
      ],
      default: 'default',
    },

    pastDays: {
      title: 'Past birthdays (days)',
      description: 'Number of days before today to include.',
      type: 'integer',
      minimum: 0,
      maximum: 365,
      default: 7,
    },

    futureDays: {
      title: 'Upcoming birthdays (days)',
      description: 'Number of days after today to include.',
      type: 'integer',
      minimum: 0,
      maximum: 365,
      default: 14,
    },

    showTodayLabel: {
      title: 'Show Today Label',
      description: "Whether to show a label for today's birthdays.",
      type: 'boolean',
      default: true,
    },

    headerBackgroundColor: {
      title: 'Header background color',
      type: 'string',
      widget: 'sphBirthdayColor',
      default: '#37669F',
    },

    headerFontColor: {
      title: 'Header font color',
      type: 'string',
      widget: 'sphBirthdayColor',
      default: '#FFFFFF',
    },

    cardBorderColor: {
      title: 'Card left border color',
      type: 'string',
      widget: 'sphBirthdayColor',
      default: '#2864A0',
    },

    cardBackgroundColor: {
      title: 'Card background color',
      type: 'string',
      widget: 'sphBirthdayColor',
      default: '#F5F8FC',
    },

    cardFontColor: {
      title: 'Card font color',
      type: 'string',
      widget: 'sphBirthdayColor',
      default: '#243247',
    },

    emptyMessage: {
      title: 'Message when no birthdays',
      description:
        'Text displayed when no birthdays match the selected period.',
      type: 'string',
      default: 'No cake for you!',
    },
  },

  required: [],
});

export default BirthdayCalendarSchema;
