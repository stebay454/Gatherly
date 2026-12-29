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

 function getDatabaseUrl() {
  const raw = process.env.DATABASE_URL?.trim();

  if(!raw){
    throw new Error(
      'Missing required environment variable: DATABASE_URL. Set it in .env or your environment (see .env.example).'
    );
  }

  let parsed;
  try {
    parsed = new URL(raw);
  } catch {
    throw new Error('Invalid DATABASE_URL: expected a valid connection string URI.');
  }

  if(!['postgres:', 'postgresql:'].includes(parsed.protocol)) {
    throw new Error(
     `Invalid DATABASE_URL protocol "${parsed.protocol}": expected "postgres:" or "postgresql:".`
    );
  }

  return raw;
 }

 export const env = {
  port: getPort(rawPort),
  allowedOrigins: allowedOrigins,
  databaseUrl: getDatabaseUrl(),
 }