import express, { type Express, type Response } from 'express';

const app: Express = express();

app.use(express.json());

app.use('/api/v1/auth', (res: Response) => {
    res.send('Welcome to the Todo API!');
});

export default app;
