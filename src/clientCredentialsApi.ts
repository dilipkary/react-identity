// API service using Client Credentials grant for backend-to-backend calls
// Not recommended for browser apps, but shown for completeness

const TOKEN_URL = 'https://localhost:44310/connect/token';
const API_BASE_URL = 'https://localhost:44302/api';
const CLIENT_ID = 'skoruba_identity_admin_api_swaggerui';
const CLIENT_SECRET = 'skoruba_admin_client_secret'; // Replace with your actual secret if different
const SCOPE = 'skoruba_identity_admin_api';

async function getAccessToken() {
  const params = new URLSearchParams();
  params.append('grant_type', 'client_credentials');
  params.append('client_id', CLIENT_ID);
  params.append('client_secret', CLIENT_SECRET);
  params.append('scope', SCOPE);

  const response = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params.toString(),
  });
  const data = await response.json();
  if (!data.access_token) throw new Error(data.error_description || 'Failed to get access token');
  return data.access_token;
}

export async function getClientsWithClientCredentials() {
  const token = await getAccessToken();
  const res = await fetch(`${API_BASE_URL}/Clients?page=1&pageSize=10`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });
  if (!res.ok) throw new Error('Failed to fetch clients');
  return res.json();
}
