import express from 'express';
import { PrismaClient } from '@prisma/client';

const app = express();
const prisma = new PrismaClient();

app.use(express.json());

app.get('/menu', async (req, res) => {
  const items = await prisma.menuItem.findMany();
  res.json(items);
});

app.post('/orders', async (req, res) => {
  const { items } = req.body;
  const order = await prisma.order.create({
    data: { items }
  });
  res.json(order);
});

export default app;

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}
