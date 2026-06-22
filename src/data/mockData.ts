export const brand = {
  name: 'Eiomra HotelDesk',
  shortName: 'HotelDesk',
  primary: '#0f5132',
  accent: '#c89b3c',
  phone: '+234 800 555 0182',
  email: 'hello@eiomrahoteldesk.test',
  address: '12B Palm Avenue, Victoria Island, Lagos'
};

export const stats = [
  { label: 'New Bookings', value: '845', trend: '+8.70%', icon: 'calendar-check' },
  { label: 'Check-ins', value: '221', trend: '+4.20%', icon: 'door-open' },
  { label: 'Checked out', value: '150', trend: '+6.10%', icon: 'bag' },
  { label: 'Revenue', value: '₦35.03m', trend: '+12.80%', icon: 'wallet' }
];

export const rooms = [
  { number: '101', type: 'Deluxe Suite', floor: 1, status: 'Occupied', price: '₦85,000', image: '/assets/room-deluxe.png' },
  { number: '102', type: 'Executive Room', floor: 1, status: 'Available', price: '₦65,000', image: '/assets/room-executive.png' },
  { number: '201', type: 'Deluxe Suite', floor: 2, status: 'Reserved', price: '₦85,000', image: '/assets/room-deluxe.png' },
  { number: '202', type: 'Standard Room', floor: 2, status: 'Cleaning', price: '₦42,000', image: '/assets/room-standard.png' },
  { number: '301', type: 'Executive Room', floor: 3, status: 'Available', price: '₦65,000', image: '/assets/room-executive.png' },
  { number: '302', type: 'Standard Room', floor: 3, status: 'Maintenance', price: '₦42,000', image: '/assets/room-standard.png' }
];

export const bookings = [
  { ref: 'EHD-2026-0001', guest: 'John Deno', room: '101', type: 'Deluxe Suite', checkIn: 'Aug 21, 2026', checkOut: 'Aug 24, 2026', status: 'Checked in', amount: '₦255,000', source: 'Website' },
  { ref: 'EHD-2026-0002', guest: 'Abir K.', room: '201', type: 'Deluxe Suite', checkIn: 'Aug 22, 2026', checkOut: 'Aug 25, 2026', status: 'Confirmed', amount: '₦255,000', source: 'Walk in' },
  { ref: 'EHD-2026-0003', guest: 'Derek Park', room: '102', type: 'Executive Room', checkIn: 'Aug 24, 2026', checkOut: 'Aug 26, 2026', status: 'Pending', amount: '₦130,000', source: 'Partner' },
  { ref: 'EHD-2026-0004', guest: 'Sofia Miller', room: '301', type: 'Executive Room', checkIn: 'Aug 25, 2026', checkOut: 'Aug 27, 2026', status: 'Confirmed', amount: '₦130,000', source: 'Website' }
];

export const guests = [
  { name: 'John Deno', email: 'john@example.com', phone: '+234 800 555 0182', nationality: 'Nigeria', stays: 4, avatar: '/assets/avatar-guest.png' },
  { name: 'Abir K.', email: 'abir@example.com', phone: '+1 555 0108', nationality: 'Canada', stays: 2, avatar: '/assets/avatar-admin.png' },
  { name: 'Sofia Miller', email: 'sofia@example.com', phone: '+44 7700 900000', nationality: 'United Kingdom', stays: 1, avatar: '/assets/avatar-staff.png' }
];

export const payments = [
  { ref: 'PAY-EHD-0001', booking: 'EHD-2026-0001', guest: 'John Deno', method: 'Online', status: 'Paid', amount: '₦255,000', date: 'Aug 18, 2026' },
  { ref: 'PAY-EHD-0002', booking: 'EHD-2026-0002', guest: 'Abir K.', method: 'POS', status: 'Partial', amount: '₦120,000', date: 'Aug 19, 2026' },
  { ref: 'PAY-EHD-0003', booking: 'EHD-2026-0003', guest: 'Derek Park', method: 'Bank Transfer', status: 'Pending', amount: '₦130,000', date: 'Aug 20, 2026' }
];

export const staff = [
  { name: 'Nora Evans', role: 'Front Desk Manager', shift: 'Morning', status: 'Active', avatar: '/assets/avatar-staff.png' },
  { name: 'Kay Ode', role: 'Housekeeping Lead', shift: 'Afternoon', status: 'Active', avatar: '/assets/avatar-admin.png' },
  { name: 'Musa Bello', role: 'Night Auditor', shift: 'Night', status: 'Active', avatar: '/assets/avatar-guest.png' }
];

export const activities = [
  { title: 'New online booking', text: 'Deluxe Suite booked from website.', type: 'booking', time: '10 minutes ago' },
  { title: 'Payment received', text: '₦255,000 received for EHD-2026-0001.', type: 'payment', time: '34 minutes ago' },
  { title: 'Room 202 cleaning', text: 'Housekeeping marked room 202 for cleaning.', type: 'room', time: '1 hour ago' },
  { title: 'Guest checked in', text: 'John Deno checked into room 101.', type: 'checkin', time: '2 hours ago' }
];

export const calendarDays = [
  { day: '20', label: 'Mon', bookings: 3, available: false },
  { day: '21', label: 'Tue', bookings: 2, available: false },
  { day: '22', label: 'Wed', bookings: 0, available: true },
  { day: '23', label: 'Thu', bookings: 2, available: false },
  { day: '24', label: 'Fri', bookings: 3, available: false },
  { day: '25', label: 'Sat', bookings: 2, available: false },
  { day: '26', label: 'Sun', bookings: 2, available: false }
];

export const platformBreakdown = [
  { label: 'Website booking', value: 61 },
  { label: 'Booking partners', value: 18 },
  { label: 'Walk-in desk', value: 13 },
  { label: 'Social media', value: 8 }
];
