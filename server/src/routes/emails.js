import express from 'express';
const emailRouter = express.Router();

emailRouter.get('/', (req, res)=> {
 const takenEmails = ['yishak@gmail.com','tamirat@gmail.com','gebre@gmail.com'];
 const { email } = req.query;
 
 const isString = (val) => typeof val === 'string' && val.trim().length > 0;
 
 if(isString(email)){
 const normalizedEmail = email.toLowerCase().trim();
  if(!(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail))){
    res.status(422).json({error: "valid email is required"});
    return;
  }
 if(takenEmails.includes(normalizedEmail)){
    res.status(200).json({taken: true});
    return;
 }
  res.status(200).json({taken: false});
  return;
 }
 res.status(422).json({error: "valid email is required"})
});

export {emailRouter}