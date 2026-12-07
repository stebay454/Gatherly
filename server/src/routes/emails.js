import express from 'express';
import { TAKEN_EMAILS } from '../data/taken.js';
const emailRouter = express.Router();

emailRouter.get('/', (req, res)=> {
 const { email } = req.query;
 
 const isString = (val) => typeof val === 'string' && val.trim().length > 0;
 
 if(isString(email)){
 const normalizedEmail = email.toLowerCase().trim();
  if(!(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail))){
    res.status(422).json({error: "valid email is required"});
    return;
  }
 if(TAKEN_EMAILS.includes(normalizedEmail)){
    res.status(200).json({taken: true});
    return;
 }
  res.status(200).json({taken: false});
  return;
 }
 res.status(422).json({error: "valid email is required"})
});

export {emailRouter}