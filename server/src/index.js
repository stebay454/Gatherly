//only start the server
import { app} from './app.js';
import { env } from './config/env.js'

app.listen(env.port, ()=> {
    console.log(`the server is running at ${env.port}`);
})

