import express from 'express';
import apiRoutes from './routes/index.js';
import globalErrorHandler from './middleware/errorHandler.js';

const app = express();
app.set('query parser', 'extended');

app.use((req, res, next) => {
  Object.defineProperty(req, 'query', {
    value: req.query,
    writable: true,
    configurable: true,
  });

  next();
});

app.use(express.json({ limit: '10kb' }));

app.use('/api/v1', apiRoutes);

app.use(globalErrorHandler);

export default app;
