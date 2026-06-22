# Eiomra HotelDesk

Eiomra HotelDesk is a TypeScript hotel and guest house reservation dashboard for room availability, bookings, check-in/check-out, payment records, guest profiles, staff, and admin management.

Built with TypeScript, Node.js, Express, PostgreSQL, Prisma, EJS, and custom CSS.

## Screenshots

### Home

![Eiomra HotelDesk home page](screenshot/home.jpeg)

### Login

![Eiomra HotelDesk login page](screenshot/login.jpeg)

### Register

![Eiomra HotelDesk register page](screenshot/register.jpeg)

### Guest Dashboard

![Eiomra HotelDesk guest dashboard](screenshot/dashboard.jpeg)

### Admin Dashboard

![Eiomra HotelDesk admin dashboard](screenshot/admin.jpeg)

### Rooms

![Eiomra HotelDesk rooms page](screenshot/rooms.jpeg)

### Bookings

![Eiomra HotelDesk bookings page](screenshot/booking.jpeg)

### Guests

![Eiomra HotelDesk guests page](screenshot/guests.jpeg)

### Staff

![Eiomra HotelDesk staff page](screenshot/staff.jpeg)

### Profile

![Eiomra HotelDesk profile page](screenshot/profile.jpeg)

## Pages

- `/` homepage
- `/login` login
- `/register` register
- `/dashboard` guest/user dashboard
- `/admin` admin dashboard
- `/rooms` rooms
- `/bookings` bookings
- `/guests` guests
- `/payments` payments
- `/staff` staff
- `/profile` profile
- `/api/stats` JSON stats API example
- `/api/rooms` JSON rooms API example

## Features

- Hotel and guest house homepage
- Guest, staff, and admin login flow
- Guest dashboard
- Admin dashboard
- Room availability management
- Booking records
- Check-in and check-out workflow screens
- Guest profiles
- Payment records
- Staff management
- PostgreSQL data model with Prisma
- Seeded demo accounts
- Realistic hotel, room, lobby, dashboard, and avatar image assets

## Tech Stack

- TypeScript
- Node.js
- Express
- PostgreSQL
- Prisma ORM
- EJS
- CSS
- JavaScript

## Setup

```bash
npm install
cp .env.example .env
```

Create a PostgreSQL database named `eiomra_hoteldesk`, then update `.env` if your database user or password is different.

```bash
npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed
npm run dev
```

Open:

```text
http://localhost:3000
```

## Demo Accounts

```text
Admin: admin@eiomra.test / password123
Staff: staff@eiomra.test / password123
Guest: guest@eiomra.test / password123
```

## Notes

- Authentication is intentionally simple for development.
- For production, add CSRF protection, stronger validation, password reset, email verification, and role-based permissions for write actions.
- Screenshot images are stored locally in the `screenshot/` folder for GitHub rendering.
