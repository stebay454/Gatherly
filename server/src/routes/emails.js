import express from 'express';
import { query } from '../db/index.js';

const emailRouter = express.Router();

emailRouter.get('/', async (req, res)=> {
 const { email } = req.query;
 
 const isString = (val) => typeof val === 'string' && val.trim().length > 0;
 
 if(!isString(email)){
  return res.status(422).json({ error: 'valid email is required'});
 }

 const normalizedEmail = email.toLowerCase().trim();

 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)){
  return res.status(422).json({ error: 'valid email is required'});
 }

 const result = await query(
  `SELECT 1
   FROM app.users
   WHERE lower(email) = $1
   LIMIT 1`,
   [normalizedEmail]
 );
  
 return res.status(200).json({ taken: result.rowCount > 0});
});

export { emailRouter };