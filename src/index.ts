import express, { type Express, type Request, type Response } from 'express';

const app: Express = express();
const port = 5000;

// Tell Express to automatically parse incoming JSON request bodies.
// included because a POST request reads data from req.body
app.use(express.json());

app.get('/', (req: Request, res: Response) => {
    res.send('Welcome to the Todo API!');
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
