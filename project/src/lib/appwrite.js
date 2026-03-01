/**
 * Appwrite Client Configuration
 * 
 * This module initializes the Appwrite SDK client and exports
 * the account service for authentication operations.
 */
import { Client, Account } from 'appwrite';

// Initialize the Appwrite client with environment variables
const client = new Client();

client
    .setEndpoint(import.meta.env.VITE_APPWRITE_ENDPOINT || 'https://cloud.appwrite.io/v1')
    .setProject(import.meta.env.VITE_APPWRITE_PROJECT_ID || '');

// Export the Account service for authentication
export const account = new Account(client);

export default client;
