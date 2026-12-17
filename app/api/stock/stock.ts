import express, { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Initialize the Express app
const app = express();

// Define the '/api/stock' route with proper typing for req and res
app.get('/api/stock', async (req: Request, res: Response) => {
  try {
    // Fetch stock details for FxckedUpBags
    const fxckedUpBags = await prisma.book.findUnique({
      where: { id: 'FxckedUpBags' },
      include: { generatedCodes: { where: { isRedeemed: true } } },
    });

    // Fetch stock details for Human Relations
    const humanRelations = await prisma.book.findUnique({
      where: { id: 'Human Relations' },
      include: { generatedCodes: { where: { isRedeemed: true } } },
    });

    if (!fxckedUpBags || !humanRelations) {
      return res.status(404).json({ error: 'Books not found' });
    }

    // Calculate used and total stock
    const fxckedUpBagsUsed = fxckedUpBags.generatedCodes.length;
    const humanRelationsUsed = humanRelations.generatedCodes.length;

    res.status(200).json({
      fxckedUpBagsStock: `${fxckedUpBagsUsed}/${fxckedUpBags.stockLimit}`,
      humanRelationsStock: `${humanRelationsUsed}/${humanRelations.stockLimit}`,
    });
  } catch (error) {
    console.error('Error fetching stock data:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Start the Express server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
