import express from 'express';
import { signupSchema } from '../schemas/signup.js';
import { query } from '../db/index.js';

const signupRouter = express.Router();

signupRouter.post('/', async (req, res)=> {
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

 const normalizedUsername = parsed.data.username;
 const normalizedEmail = parsed.data.email;
 const country = parsed.data.country;

 try {
   await query(
      `INSERT INTO app.users (username, email, country)
       VALUES ($1, $2, $3)`,
       [normalizedUsername, normalizedEmail, country]
   );
 return res.status(201).json({message: 'Signup successful'});
 } catch(err) {
   if(err.code === '23505') {
      if(err. constraint === 'idx_users_lower_username_key'){
         return res.status(409).json({
            error: 'This username is already taken',
            fields: {
               username: 'This username is already taken',
            },
         });
      }

      if(err.constraint === 'idx_users_lower_email_key') {
         return res.status(409).json({
            error: 'This email is already taken',
            fields: {
               email: 'This email is already taken',           
             },
         });
      }
   }
    // here express 5 forwards rejected promises from async handlers to error middleware
    throw err;
 }
});
export { signupRouter }