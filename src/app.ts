import express from 'express';
import routes from './routes';

const app = express();
app.use(express.json());
// Express 5 leaves req.body undefined when there is no body to parse
app.use((request, _, next) => {
  request.body ??= {};
  next();
});
app.use(routes);

export default app;
