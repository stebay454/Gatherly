import express from 'express';
import { submitOrderSchema } from '../schemas/order.js';
import { VALID_PROMO } from '../data/promos.js';
const ordersRouter = express.Router();

function isCardExpired(expiry){
    const [monthStr, yearStr] = expiry.split('/');
    const expMonth = Number(monthStr);
    const expYear = 2000 + Number(yearStr);

    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth() + 1;

    return expYear < currentYear || (expYear === currentYear && expMonth < currentMonth);
}

ordersRouter.post('/', (req, res) => {
  const parsed = submitOrderSchema.safeParse(req.body);
  
  if(!parsed.success){
    const fields = {};

    for (const issue of parsed.error.issues) {
      const fieldPath = issue.path[0] || 'root.serverError';
      if (fieldPath && !fields[fieldPath]) {
        fields[fieldPath] = issue.message;
      }
    }

    return res.status(422).json({
      error: 'Validation failed',
      fields,
    });
  }

  const {expiry, promo, cardNumber} = parsed.data;

  if(isCardExpired(expiry)){
    return res.status(422).json({
        error: 'Card has expired',
        fields: {
            expiry: 'Card has expired',
        },
    });
  }

  if(promo) {
    const normalizedPromo = promo.toLowerCase();
    if(!VALID_PROMO.includes(normalizedPromo)){
        return res.status(409).json({
            error: 'Invalid or expired promo code',
            fields: {
                promo: 'Invalid or expired promo code',
            },
        });
    }
  }

  const digitsOnly = cardNumber.replace(/\D/g,'');
  if(digitsOnly.endsWith('0000')) {
    return res.status(402).json({
    error: 'Card was declined',
    fields: {
        cardNumber: 'Card was declined',
    },
    });
  }


  return res.status(201).json({
    message: 'Order submitted successfully',
  });
}); 
export { ordersRouter}