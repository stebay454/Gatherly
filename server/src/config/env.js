 const  rawPort = process.env.PORT;
 function getPort(envPort, defaultPort = 3000){
    if(envPort === undefined || envPort.trim() === ""){
      return defaultPort;
    }
    const port = Number(envPort);
    if(!Number.isInteger(port) || port <= 0 || port > 65535){
        throw new Error(`Invalid PORT "${envPort}". Expected an integer between 1 and 65535.`);
    }
    return port;
 }

 const allowedOrigins = process.env.CORS_ORIGINS ? process.env.CORS_ORIGINS.split(",").map(origin => origin.trim()) : ['http://localhost:5173','http://127.0.0.1:5173'];

 export const env = {
  port: getPort(rawPort),
  allowedOrigins: allowedOrigins,
 }
