# Event Manager

## Overview

An Angular calendar for booking events on working days. It shows public holidays for India, refuses bookings on weekends and holidays, and emails an invitation to the guest.

## Features

- Monthly calendar with previous and next navigation
- Holidays from Calendarific; click a date to see its holiday or event
- Guest form (event, date, guest name, email) that rejects weekends and holidays
- Email invitation through EmailJS
- Events saved in the browser's local storage

Pages: `/calendar` and `/guests`.

## Technology stack

Angular 20 (standalone components), TypeScript, Tailwind CSS, Calendarific API, EmailJS.

## How it works

The calendar loads the month's holidays from Calendarific and merges them with saved events. On submit, the guest form checks the date against weekends and that year's holidays, sends the email, and only then saves the event, so a failed email does not leave an event behind.

## Project structure

```text
src/app/
  calendar/                 month view
  components/guest-form/    booking form and email
  components/sidebar/       navigation
  services/                 event storage
  app.routes.ts
src/environments/           API keys (environment.ts is not committed)
scripts/ensure-environment.mjs
```

## Installation

Needs Node.js 20.19+ or 22.12+, a [Calendarific](https://calendarific.com) API key, and an [EmailJS](https://www.emailjs.com) service and template.

```bash
git clone https://github.com/Ru-04/Event-Manager.git
cd Event-Manager
npm ci
cp src/environments/environment.example.ts src/environments/environment.ts
```

Fill in `environment.ts`:

| Field | From |
|---|---|
| `calendarificApiKey` | Calendarific dashboard |
| `emailjsServiceId` | EmailJS email service |
| `emailjsTemplateId` | EmailJS template |
| `emailjsPublicKey` | EmailJS account |

The EmailJS template receives `to_name`, `email`, `event_name` and `event_date`.

## Running

```bash
npm start         # http://localhost:4200
npm run build     # output in dist/
```

## Testing

The production build succeeds. The date handling was checked in New York, Vancouver and India time zones: a chosen date stays the same day in all three. `npm test` currently fails because the spec files import class names that do not exist. Live Calendarific and EmailJS calls have not been tested.

## Limitations

- Holidays are fixed to India (`IN`).
- Events are stored in one browser only.
- Keys in `environment.ts` are part of the built JavaScript, so anyone using the site can read them.

## Future improvements

- Choose the holiday country.
- Call Calendarific and send email from a small server so keys stay private.
- Fix the spec files.

## Author

GitHub: https://github.com/Ru-04
