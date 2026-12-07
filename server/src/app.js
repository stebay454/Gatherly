import express from 'express';
import cors from 'cors';
import { env } from './config/env.js'
import  { healthRouter } from './routes/health.js';
import  { echoRouter} from './routes/echo.js';
import { emailRouter } from './routes/emails.js';
import { signupRouter } from './routes/signup.js';
const app = express();

app.use(cors ({
    origin: env.allowedOrigins
}));

app.use((req, res, next)=> {
    console.log(req.method, req.path);
    next();
})
app.use(express.json());

app.use('/api/health', healthRouter)

app.use('/api/echo', echoRouter)

app.use('/api/emails/check', emailRouter)

app.use('/api/signup', signupRouter)
app.all('{/*any}', (req, res)=> {
    res.status(404).json({error: 'Resource not Found'});
});

export {app };