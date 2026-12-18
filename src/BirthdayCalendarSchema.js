const BirthdayCalendarSchema = () => ({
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
        'variation',
      ],
    },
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
  },

  required: [],
});

export default BirthdayCalendarSchema;
