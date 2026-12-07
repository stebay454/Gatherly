import express from 'express';
const signupRouter = express.Router();
import { signupSchema } from '../schemas/signup.js';
import { TAKEN_EMAILS, TAKEN_USERNAMES } from '../data/taken.js';
signupRouter.post('/', (req, res)=> {
 const parsed = signupSchema.safeParse(req.body);
 
 if(!parsed.success){
    const fields = {};

    for(const issue of parsed.error.issues){
     const fieldName = issue.path[0];
     if(fieldName && !fields[fieldName]){
        fields[fieldName] = issue.message;
     }
    }

    return res.status(422).json({
        error: "Validation failed",
        fields,
    });
 }

 const normalizedUsername = parsed.data.username.toLowerCase();
 const normalizedEmail = parsed.data.email.toLowerCase();

 if(TAKEN_USERNAMES.includes(normalizedUsername)){
   return res.status(409).json({
      error: "This username is already taken",
      fields: {
         username: 'This username is already taken',
      },
   });
 }
 if(TAKEN_EMAILS.includes(normalizedEmail)){
   return res.status(409).json({
      error: 'This email is already taken',
      fields: {
         email: 'This email is already taken'
      }
   })
 }
 return res.status(201).json({message: 'Signup successful'});
});
export { signupRouter }