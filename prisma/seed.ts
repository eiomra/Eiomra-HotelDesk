import { PrismaClient, Role, RoomStatus, BookingStatus, PaymentStatus, PaymentMethod } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('password123', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@eiomra.test' },
    update: {},
    create: {
      name: 'Al Mamun',
      email: 'admin@eiomra.test',
      passwordHash,
      role: Role.ADMIN,
      avatarUrl: '/assets/avatar-admin.png'
    }
  });

  const staffUser = await prisma.user.upsert({
    where: { email: 'staff@eiomra.test' },
    update: {},
    create: {
      name: 'Nora Evans',
      email: 'staff@eiomra.test',
      passwordHash,
      role: Role.STAFF,
      avatarUrl: '/assets/avatar-staff.png'
    }
  });

  const guestUser = await prisma.user.upsert({
    where: { email: 'guest@eiomra.test' },
    update: {},
    create: {
      name: 'John Deno',
      email: 'guest@eiomra.test',
      passwordHash,
      role: Role.GUEST,
      avatarUrl: '/assets/avatar-guest.png'
    }
  });

  const staff = await prisma.staff.upsert({
    where: { userId: staffUser.id },
    update: {},
    create: {
      userId: staffUser.id,
      position: 'Front Desk Manager',
      department: 'Operations',
      shift: 'Morning'
    }
  });

  const guest = await prisma.guest.upsert({
    where: { userId: guestUser.id },
    update: {},
    create: {
      userId: guestUser.id,
      phone: '+234 800 555 0182',
      nationality: 'Nigeria',
      documentNumber: 'NGA-2026-HD',
      preferences: 'Quiet room, late checkout when available'
    }
  });

  const deluxe = await prisma.roomType.upsert({
    where: { slug: 'deluxe-suite' },
    update: {},
    create: {
      name: 'Deluxe Suite',
      slug: 'deluxe-suite',
      description: 'Spacious suite with lounge area, workspace, premium bed, and balcony view.',
      basePrice: 85000,
      capacity: 2,
      amenities: ['King bed', 'Wi-Fi', 'Breakfast', 'Workspace', 'Smart TV'],
      imageUrl: '/assets/room-deluxe.png'
    }
  });

  const executive = await prisma.roomType.upsert({
    where: { slug: 'executive-room' },
    update: {},
    create: {
      name: 'Executive Room',
      slug: 'executive-room',
      description: 'Business-friendly room with fast internet, work desk, and city view.',
      basePrice: 65000,
      capacity: 2,
      amenities: ['Queen bed', 'Wi-Fi', 'Desk', 'Mini bar'],
      imageUrl: '/assets/room-executive.png'
    }
  });

  const standard = await prisma.roomType.upsert({
    where: { slug: 'standard-room' },
    update: {},
    create: {
      name: 'Standard Room',
      slug: 'standard-room',
      description: 'Comfortable room for short stays with all essential guest amenities.',
      basePrice: 42000,
      capacity: 2,
      amenities: ['Double bed', 'Wi-Fi', 'Shower', 'TV'],
      imageUrl: '/assets/room-standard.png'
    }
  });

  const roomsData = [
    { roomNumber: '101', floor: 1, status: RoomStatus.OCCUPIED, typeId: deluxe.id },
    { roomNumber: '102', floor: 1, status: RoomStatus.AVAILABLE, typeId: executive.id },
    { roomNumber: '201', floor: 2, status: RoomStatus.RESERVED, typeId: deluxe.id },
    { roomNumber: '202', floor: 2, status: RoomStatus.CLEANING, typeId: standard.id },
    { roomNumber: '301', floor: 3, status: RoomStatus.AVAILABLE, typeId: executive.id },
    { roomNumber: '302', floor: 3, status: RoomStatus.MAINTENANCE, typeId: standard.id }
  ];

  const rooms = [];
  for (const roomData of roomsData) {
    rooms.push(await prisma.room.upsert({
      where: { roomNumber: roomData.roomNumber },
      update: roomData,
      create: roomData
    }));
  }

  const booking = await prisma.booking.upsert({
    where: { reference: 'EHD-2026-0001' },
    update: {},
    create: {
      reference: 'EHD-2026-0001',
      guestId: guest.id,
      userId: admin.id,
      roomId: rooms[0].id,
      checkInDate: new Date('2026-08-21T14:00:00.000Z'),
      checkOutDate: new Date('2026-08-24T11:00:00.000Z'),
      status: BookingStatus.CHECKED_IN,
      source: 'Website',
      adultCount: 2,
      childCount: 0,
      amount: 255000,
      notes: 'Airport pickup requested.'
    }
  });

  await prisma.payment.upsert({
    where: { id: 'seed-payment-1' },
    update: {},
    create: {
      id: 'seed-payment-1',
      bookingId: booking.id,
      amount: 255000,
      method: PaymentMethod.ONLINE,
      status: PaymentStatus.PAID,
      transactionRef: 'PAY-EHD-0001',
      paidAt: new Date('2026-08-18T09:24:00.000Z')
    }
  });

  await prisma.checkIn.upsert({
    where: { bookingId: booking.id },
    update: {},
    create: {
      bookingId: booking.id,
      staffId: staff.id,
      keyCard: 'KC-101-A',
      depositAmount: 20000,
      notes: 'Guest checked in with one suitcase.'
    }
  });

  await prisma.activity.createMany({
    data: [
      { title: 'New online booking', description: 'Deluxe Suite booked from website.', type: 'booking' },
      { title: 'Payment received', description: '₦255,000 received for EHD-2026-0001.', type: 'payment' },
      { title: 'Room 202 cleaning', description: 'Housekeeping marked room 202 for cleaning.', type: 'room' },
      { title: 'Guest checked in', description: 'John Deno checked into room 101.', type: 'checkin' }
    ],
    skipDuplicates: true
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
