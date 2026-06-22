import { Router } from 'express';
import { brand, rooms, stats, bookings, guests, payments, staff, activities, calendarDays, platformBreakdown } from '../data/mockData';
import { prisma } from '../lib/prisma';
import { requireAdmin, requireAuth } from '../middleware/auth';

export const mainRouter = Router();

mainRouter.get('/', (req, res) => {
  res.render('pages/home', {
    title: `${brand.name} - Hotel and Guest House Reservation Dashboard`,
    active: 'home',
    brand,
    featuredRooms: rooms.slice(0, 4)
  });
});

mainRouter.get('/dashboard', requireAuth, async (req, res) => {
  res.render('pages/dashboard', {
    title: 'Guest Dashboard',
    active: 'dashboard',
    brand,
    stats,
    bookings,
    rooms,
    payments,
    activities,
    calendarDays,
    platformBreakdown
  });
});

mainRouter.get('/admin', requireAdmin, async (req, res) => {
  res.render('pages/admin', {
    title: 'Admin Dashboard',
    active: 'admin',
    brand,
    stats,
    bookings,
    rooms,
    guests,
    payments,
    staff,
    activities,
    calendarDays,
    platformBreakdown
  });
});

mainRouter.get('/rooms', requireAuth, async (req, res) => {
  res.render('pages/rooms', { title: 'Rooms', active: 'rooms', brand, rooms });
});

mainRouter.get('/bookings', requireAuth, async (req, res) => {
  res.render('pages/bookings', { title: 'Bookings', active: 'bookings', brand, bookings, rooms });
});

mainRouter.get('/guests', requireAdmin, async (req, res) => {
  res.render('pages/guests', { title: 'Guests', active: 'guests', brand, guests });
});

mainRouter.get('/payments', requireAuth, async (req, res) => {
  res.render('pages/payments', { title: 'Payments', active: 'payments', brand, payments });
});

mainRouter.get('/staff', requireAdmin, async (req, res) => {
  res.render('pages/staff', { title: 'Staff', active: 'staff', brand, staff });
});

mainRouter.get('/profile', requireAuth, async (req, res) => {
  res.render('pages/profile', { title: 'Profile', active: 'profile', brand, bookings, payments });
});

mainRouter.get('/api/stats', requireAuth, async (req, res) => {
  try {
    const [roomCount, bookingCount, guestCount, paymentCount] = await Promise.all([
      prisma.room.count(),
      prisma.booking.count(),
      prisma.guest.count(),
      prisma.payment.count()
    ]);

    return res.json({ roomCount, bookingCount, guestCount, paymentCount });
  } catch (error) {
    return res.json({
      roomCount: rooms.length,
      bookingCount: bookings.length,
      guestCount: guests.length,
      paymentCount: payments.length,
      source: 'mock-fallback'
    });
  }
});

mainRouter.get('/api/rooms', requireAuth, async (req, res) => {
  try {
    const dbRooms = await prisma.room.findMany({
      include: { type: true },
      orderBy: [{ floor: 'asc' }, { roomNumber: 'asc' }]
    });
    return res.json(dbRooms);
  } catch (error) {
    return res.json({ rooms, source: 'mock-fallback' });
  }
});
