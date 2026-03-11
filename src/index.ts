import express, { type Express } from 'express';
import route from './routes.js';
const app: Express = express();
const port: number = 3333;

app.use(express.json());
app.use(route);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
