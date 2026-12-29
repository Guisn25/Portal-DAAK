import express from 'express';

const app = express();
const PORT = Number(process.env.PORT ?? 3000);

app.use(express.json());

app.get('/api/v1/health', (_req, res) => {
  res.status(200).json({
    status: 'AAAAAaaaAAaaaAA',
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Backend running on port ${PORT}`);
});
