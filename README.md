# volto-sph-birthdaycalendar

A standalone Volto add-on for Sparknet that displays recent, today's, and upcoming employee birthdays and lets employees manage their own birthday preferences. It uses the separate `sph-birthdaycalendar` Plone backend.

## Release status

**Version: 0.2.0** (planned Git release). Functionality described below has been manually verified in the development environment. Automated tests and production deployment are not yet complete.

## Requirements

- Volto 18.7.0 / React 18
- Plone 6 with the `sph-birthdaycalendar` backend installed and activated
- Authenticated access to `@upcoming-birthdays` and `@birthday-preferences`
- pnpm workspace for local development

## Birthday Calendar block

Add **Birthday Calendar** from the **Common** block group. The block supports independently configurable instances, including multiple blocks with different date windows on one page.

| Setting | Default | Notes |
| --- | --- | --- |
| Title | Birthdays | Text shown above the list or inside Celebration's header |
| Past birthdays | 7 | Days before today, 0–365 |
| Upcoming birthdays | 14 | Days after today, 0–365 |
| Show Today label | Enabled | Hide redundant `(Today!)` text when desired |
| Empty message | No cake for you! | Per-block text for periods without birthdays |
| Style | Default | Default, Styled, Celebration |

The block requests `GET /@upcoming-birthdays?past_days=7&future_days=14` through Volto's Redux API middleware. Volto supplies the `/++api++` prefix and authentication. The backend returns only opted-in members, determines the date in `Europe/Amsterdam`, and observes February 29 on February 28 in non-leap years.

The display includes relative dates such as `1 day ago`, `Today!`, or `in 3 days`. Loading, error, and empty states are handled. Redux results are keyed by date-window combination (for example, `7:14` and `0:21`) to prevent one block from overwriting another's response.

## Presentation variations

### Default

The original simple birthday list, retained as the default for existing blocks.

### Styled

A separate list presentation with card backgrounds and an accent border. Colors can be overridden through CSS custom properties in the Sparknet theme.

### Celebration

An enclosed, rounded panel inspired by Sparknet's Apps section, featuring:

- A colored header with the configured title and a cake-with-candles asset.
- A white panel body and birthday cards with a colored left border.
- A configurable message inside the panel when no birthdays match the window; the header and cake remain visible.
- Five editor-controlled colors, independently stored for each block.

| Celebration color | Initial default | Block property |
| --- | --- | --- |
| Header background | `#37669F` | `headerBackgroundColor` |
| Header font | `#FFFFFF` | `headerFontColor` |
| Card left border | `#2864A0` | `cardBorderColor` |
| Card background | `#F5F8FC` | `cardBackgroundColor` |
| Card font | `#243247` | `cardFontColor` |

Editors select colors using the reusable `BirthdayColorWidget`, which offers a native color picker and hexadecimal text input. Valid six-digit hexadecimal values are applied as scoped CSS variables; invalid values fall back to the stylesheet defaults. These initial colors are design defaults, not a certified corporate palette.

Relevant variables include `--sph-celebration-header-bg`, `--sph-celebration-header-text`, `--sph-birthday-accent`, `--sph-birthday-background`, and `--sph-birthday-text`. The add-on keeps birthday data retrieval separate from presentation so future Marketing artwork, icons, typography, and layouts can be changed independently.

**Artwork attribution:** Visual in this file was generated with Microsoft Copilot.

## Birthday Preferences

The add-on adds **Birthday Preferences** to the existing Volto user menu using `AppExtras` and the `toolbar-user-menu` Pluggable slot. The independent `/birthday-preferences` route does not replace Volto's Personal Information page or modify Volto core.

Authenticated employees can:

- Set their birth day and month, without entering a birth year.
- Opt in or out of the calendar.
- Save changes through `PATCH /@birthday-preferences`.
- Clear their birthday locally and then save to persist the removal.

The page loads current values through `GET /@birthday-preferences`. It uses Semantic UI React, client-side date validation including February 29, and server-side validation in Plone. Saving displays confirmation; editing any field or clearing the date resets stale success/error feedback. Unsaved changes are discarded on refresh.

### Nested block support

The Birthday Calendar block supports:

- Standard Volto pages
- EEA Columns blocks (`@eeacms/volto-columns-block`)
- Volto Grid blocks

Grid support is enabled through the add-on configuration,
without modifying Volto core.

## Development setup

Development checkout:

`/opt/plone/sparknet-test/frontend/packages/volto-sph-birthdaycalendar`

Independent repository: [ghnire/volto-sph-birthdaycalendar](https://github.com/ghnire/volto-sph-birthdaycalendar)

The frontend includes `volto-sph-birthdaycalendar` as a pnpm workspace dependency and registers it in `volto.config.js`. Restart Volto after changes to add-on registration or reducers.

Key files:

- `src/index.js`: block, variation, widget, reducer, route, and AppExtras registration
- `src/BirthdayCalendarView.jsx`, `src/BirthdayCalendarEdit.jsx`, `src/BirthdayCalendarSchema.js`: calendar and editor
- `src/variations/Default.jsx`, `Styled.jsx`, `Celebration.jsx`: presentations
- `src/variations/styled.less`, `celebration.less`: scoped styling
- `src/widgets/BirthdayColorWidget.jsx`: custom hexadecimal color input
- `src/BirthdayPreferences.jsx`, `src/BirthdayPreferencesMenu.jsx`: profile form and menu integration
- `src/actions/`, `src/reducers/`: authenticated API requests and state

## Manual verification

Verified in development:

- Calendar block registration, edit/view rendering, and authenticated birthday retrieval
- Independent date windows for two blocks on the same page
- Optional Today label and configurable empty message
- Default, Styled, and Celebration variations
- Celebration header, cake artwork, enclosed panel, and empty state
- Five independently editable Celebration colors
- Birthday preferences GET/PATCH, opt-in, validation, persistence, and save-status feedback

## Future work

- Automated regression and integration tests
- Accessibility, responsive layout, and translation review
- Additional Marketing-provided variations and artwork
- Final security and deployment checks before production release

## License

MIT. See `LICENSE`.
