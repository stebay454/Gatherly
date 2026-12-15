import express from "express";
import { VALID_PROMO } from "../data/promos.js";
const promoRouter = express.Router();

promoRouter.get('/', (req, res) => {
  const { promo } = req.query;
  const isString = (val) => typeof val === 'string' && val.trim().length > 0;
   
  if(isString(promo)){
   const normalizedPromo = promo.toLowerCase().trim();
   if(VALID_PROMO.includes(normalizedPromo)){
    res.status(200).json({valid: true})
    return; 
   }
   res.status(200).json({valid: false});
   return;
  }
  res.status(422).json({error: 'valid promo is required'});
})
export { promoRouter };