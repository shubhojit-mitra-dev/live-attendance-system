import express from 'express';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import authRoute from '../routes/auth.route.js';

export const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan(function (tokens, req, res) {
  return [
    tokens.method(req, res),
    tokens.url(req, res),
    tokens.status(req, res),
  ].join(' ')
}));
app.use(cookieParser());

// api routes
app.use('/api/auth', authRoute);

app.get('/', (req, res) => {
  res.send('Hello world!');
})


