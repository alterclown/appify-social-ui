// Detect if the app is running in development or production mode
const IS_DEV = import.meta.env.DEV;

// Define your backend URLs
const DEV_API_URL = "http://127.0.0.1:8000/api"; 
const PROD_API_URL = "https://api.yourdomain.com";

export const API_SERVER = IS_DEV ? DEV_API_URL : PROD_API_URL;