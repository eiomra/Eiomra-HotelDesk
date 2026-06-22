import path from 'path';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import express, { NextFunction, Request, Response } from 'express';
import { authRouter } from './routes/auth';
import { mainRouter } from './routes';
import { attachCurrentUser } from './middleware/auth';

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 3000);
const cookieSecret = process.env.COOKIE_SECRET || 'dev-only-cookie-secret';

app.set('view engine', 'ejs');
app.set('views', path.join(process.cwd(), 'src', 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser(cookieSecret));
app.use('/css', express.static(path.join(process.cwd(), 'public', 'css')));
app.use('/js', express.static(path.join(process.cwd(), 'public', 'js')));
app.use('/assets', express.static(path.join(process.cwd(), 'public', 'assets')));
app.use(attachCurrentUser);

app.use(authRouter);
app.use(mainRouter);

app.use((req, res) => {
  res.status(404).render('pages/not-found', {
    title: 'Page not found',
    active: 'not-found'
  });
});

app.use((error: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(error);
  res.status(500).render('pages/error', {
    title: 'Server error',
    active: 'error',
    message: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong.'
  });
});

app.listen(port, () => {
  console.log(`Eiomra HotelDesk running at http://localhost:${port}`);
});
