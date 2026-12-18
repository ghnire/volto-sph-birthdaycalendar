const BirthdayCalendarSchema = () => ({
  title: 'Birthday Calendar',

  fieldsets: [
    {
      id: 'default',
      title: 'Default',
      fields: ['title', 'pastDays', 'futureDays'],
    },
  ],

  properties: {
    title: {
      title: 'Title',
      type: 'string',
      default: 'Birthdays',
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
  },

  required: [],
});

export default BirthdayCalendarSchema;
