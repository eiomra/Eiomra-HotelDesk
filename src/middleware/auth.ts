import { NextFunction, Request, Response } from 'express';
import { prisma } from '../lib/prisma';

export async function attachCurrentUser(req: Request, res: Response, next: NextFunction) {
  const userId = req.signedCookies?.ehd_user_id;

  if (!userId) {
    res.locals.currentUser = null;
    return next();
  }

  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, name: true, email: true, role: true, avatarUrl: true }
    });
    res.locals.currentUser = user;
  } catch (error) {
    res.locals.currentUser = null;
  }

  return next();
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (!res.locals.currentUser) {
    return res.redirect(`/login?next=${encodeURIComponent(req.originalUrl)}`);
  }

  return next();
}

export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (!res.locals.currentUser) {
    return res.redirect(`/login?next=${encodeURIComponent(req.originalUrl)}`);
  }

  if (res.locals.currentUser.role !== 'ADMIN') {
    return res.status(403).render('pages/forbidden', {
      title: 'Admin access required',
      active: 'admin'
    });
  }

  return next();
}
