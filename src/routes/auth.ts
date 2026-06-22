import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { prisma } from '../lib/prisma';
import { brand } from '../data/mockData';

export const authRouter = Router();

const cookieOptions = {
  httpOnly: true,
  signed: true,
  sameSite: 'lax' as const,
  maxAge: 1000 * 60 * 60 * 24 * 7
};

authRouter.get('/login', (req, res) => {
  res.render('pages/login', {
    title: 'Login',
    active: 'login',
    brand,
    error: null,
    email: '',
    next: typeof req.query.next === 'string' ? req.query.next : '/dashboard'
  });
});

authRouter.post('/login', async (req, res) => {
  const { email, password, next } = req.body;

  try {
    const user = await prisma.user.findUnique({ where: { email } });
    const isValid = user ? await bcrypt.compare(password, user.passwordHash) : false;

    if (!user || !isValid) {
      return res.status(401).render('pages/login', {
        title: 'Login',
        active: 'login',
        brand,
        error: 'Invalid email or password.',
        email,
        next: next || '/dashboard'
      });
    }

    res.cookie('ehd_user_id', user.id, cookieOptions);
    return res.redirect(next || (user.role === 'ADMIN' ? '/admin' : '/dashboard'));
  } catch (error) {
    return res.status(500).render('pages/login', {
      title: 'Login',
      active: 'login',
      brand,
      error: 'Unable to sign in. Make sure PostgreSQL and Prisma migrations are ready.',
      email,
      next: next || '/dashboard'
    });
  }
});

authRouter.get('/register', (req, res) => {
  res.render('pages/register', {
    title: 'Register',
    active: 'register',
    brand,
    error: null,
    form: {}
  });
});

authRouter.post('/register', async (req, res) => {
  const { name, email, phone, password, confirmPassword } = req.body;

  if (!name || !email || !password || password.length < 6) {
    return res.status(400).render('pages/register', {
      title: 'Register',
      active: 'register',
      brand,
      error: 'Please provide your name, email, and a password with at least 6 characters.',
      form: req.body
    });
  }

  if (password !== confirmPassword) {
    return res.status(400).render('pages/register', {
      title: 'Register',
      active: 'register',
      brand,
      error: 'Passwords do not match.',
      form: req.body
    });
  }

  try {
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
        avatarUrl: '/assets/avatar-guest.png',
        guestProfile: {
          create: {
            phone,
            nationality: 'Nigeria'
          }
        }
      }
    });

    res.cookie('ehd_user_id', user.id, cookieOptions);
    return res.redirect('/dashboard');
  } catch (error) {
    return res.status(500).render('pages/register', {
      title: 'Register',
      active: 'register',
      brand,
      error: 'Unable to create account. The email may already exist or the database is not ready.',
      form: req.body
    });
  }
});

authRouter.post('/logout', (req, res) => {
  res.clearCookie('ehd_user_id');
  res.redirect('/');
});
