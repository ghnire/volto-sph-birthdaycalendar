# volto-sph-birthdaycalendar

A standalone Volto 18.7.0 add-on for displaying employee birthdays and managing personal birthday preferences. Designed to work with the `sph-birthdaycalendar` Plone backend.

## Status

Development version: **0.1.0**. The birthday block and birthday preferences page have been manually tested in the Sparknet development environment. Automated tests and production deployment are not yet complete.

## Requirements

- Volto 18.7.0 and React 18
- `sph-birthdaycalendar` backend installed and activated on Plone 6
- Authenticated access to the backend REST API
- pnpm workspace for local development

## Birthday Calendar block

Add **Birthday Calendar** from the **Common** block group. Editors can configure:

| Field | Default | Range |
| --- | --- | --- |
| Title | Birthdays | Text |
| Past birthdays (`pastDays`) | 7 days | 0–365 |
| Upcoming birthdays (`futureDays`) | 14 days | 0–365 |

The block requests `GET /@upcoming-birthdays?past_days=7&future_days=14` using Volto's Redux API middleware. Volto adds the `/++api++` prefix automatically. The backend determines today's date in `Europe/Amsterdam`, returns opted-in members only, and observes February 29 birthdays on February 28 in non-leap years.

Results are shown chronologically, with relative labels such as **1 day ago**, **Today!**, or **in 3 days**. Loading, empty, and error states are handled. A zero-day past window excludes birthdays before today.

Multiple blocks on one page may use different intervals: Redux results are stored under query keys such as `7:14` and `0:21`, avoiding cross-block overwrites.

## Birthday Preferences

The add-on adds **Birthday Preferences** to Volto's existing user menu using `AppExtras` and the `toolbar-user-menu` Pluggable slot. It registers a separate `/birthday-preferences` route. No Volto core component or standard Personal Information form is replaced.

Authenticated employees can:

- Select a birth day (1–31) and month (January–December).
- Opt in or out of the employee birthday calendar.
- Save preferences using `PATCH /@birthday-preferences`.
- Clear the birthday locally, then click **Save preferences** to persist the cleared date and opt-out setting.

The page loads current values with `GET /@birthday-preferences`. The form uses Semantic UI React components and client-side date validation, including February 29. The backend remains authoritative for validation and access control. No birth year is requested.

### Save feedback

- Saving displays a success message when completed.
- Editing the day, month, or visibility checkbox clears stale success and error feedback.
- **Clear birthday** also resets feedback; it does not save automatically.
- Unsaved changes remain local and are discarded on reload.
- Loading, saving, validation errors, and API failures have distinct feedback states.

## Development integration

The add-on lives at:

`/opt/plone/sparknet-test/frontend/packages/volto-sph-birthdaycalendar`

It is an independent Git repository: [ghnire/volto-sph-birthdaycalendar](https://github.com/ghnire/volto-sph-birthdaycalendar).

The development frontend includes it as a pnpm workspace dependency and lists `volto-sph-birthdaycalendar` in `volto.config.js`. Restart Volto after changes to add-on configuration or Redux reducer registration.

Relevant source files:

- `src/index.js`: block, reducer, route, and AppExtras registration.
- `src/BirthdayCalendarView.jsx`: birthday list rendering.
- `src/BirthdayCalendarEdit.jsx` and `src/BirthdayCalendarSchema.js`: editor sidebar.
- `src/actions/birthdays.js` and `src/reducers/birthdays.js`: keyed calendar queries.
- `src/BirthdayPreferencesMenu.jsx`: user-menu entry.
- `src/BirthdayPreferences.jsx`: editable preferences form.
- `src/actions/birthdayPreferences.js` and `src/reducers/birthdayPreferences.js`: preferences GET/PATCH state and save-status reset.

## Verified manually

- Block appears in the chooser and renders in edit/view mode.
- Birthday list loads from the authenticated backend.
- Block title and intervals persist and affect API requests.
- Two blocks with different windows render independently.
- Birthday Preferences menu link and route work.
- Preferences load, edit, save, and persist after refresh.
- Form validation, opt-in checkbox, clear action, styling, and save-feedback reset work.

## Next steps

- Add automated regression and integration tests later.
- Review accessibility, translations, and mobile presentation.
- Perform final integration and security checks before tagging a release or deploying to production.
