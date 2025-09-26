export async function getRoles({ page = 1, pageSize = 10, search = '' } = {}) {
  const token = await getAccessToken();
  const params = new URLSearchParams();
  params.append('page', page.toString());
  params.append('pageSize', pageSize.toString());
  if (search) params.append('search', search);
  const res = await fetch(`${API_ENDPOINTS.roles}?${params.toString()}`, {
    headers: authHeaders(token),
  });
  if (!res.ok) throw new Error('Failed to fetch roles');
  return res.json();
}
// Fetch users API
import { API_ENDPOINTS } from './apiEndpoints';
export async function getUsers({ page = 1, pageSize = 10, search = '' } = {}) {
  const token = await getAccessToken();
  const params = new URLSearchParams();
  params.append('page', page.toString());
  params.append('pageSize', pageSize.toString());
  if (search) params.append('search', search);
  const res = await fetch(`${API_ENDPOINTS.users}?${params.toString()}`, {
    headers: authHeaders(token),
  });
  if (!res.ok) throw new Error('Failed to fetch users');
  return res.json();
}
// Centralized API service for IdentityServer Admin endpoints using client credentials grant
// Usage: import { getClients, getIdentityResources, ... } from './api';

const TOKEN_URL = 'https://localhost:44310/connect/token';
const CLIENT_ID = 'adminapi';
const CLIENT_SECRET = 'adminapi';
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

function authHeaders(token: string) {
  return {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
  };
}

export async function getClients({ page = 1, pageSize = 10, search = '' } = {}) {
  const token = await getAccessToken();
  const params = new URLSearchParams();
  params.append('page', page.toString());
  params.append('pageSize', pageSize.toString());
  if (search) params.append('search', search);
  const res = await fetch(`${API_ENDPOINTS.clients}?${params.toString()}`, {
    headers: authHeaders(token),
  });
  if (!res.ok) throw new Error('Failed to fetch clients');
  return res.json();
}

export async function getIdentityResources() {
  const token = await getAccessToken();
  const res = await fetch(`${API_ENDPOINTS.identityResources}`, {
    headers: authHeaders(token),
  });
  if (!res.ok) throw new Error('Failed to fetch identity resources');
  return res.json();
}

export async function getApiResources() {
  const token = await getAccessToken();
  const res = await fetch(`${API_ENDPOINTS.apiResources}`, {
    headers: authHeaders(token),
  });
  if (!res.ok) throw new Error('Failed to fetch API resources');
  return res.json();
}

export async function getApiScopes() {
  const token = await getAccessToken();
  const res = await fetch(`${API_ENDPOINTS.apiScopes}`, {
    headers: authHeaders(token),
  });
  if (!res.ok) throw new Error('Failed to fetch API scopes');
  return res.json();
}

export async function getIdentityProviders() {
  const token = await getAccessToken();
  const res = await fetch(`${API_ENDPOINTS.identityProviders}`, {
    headers: authHeaders(token),
  });
  if (!res.ok) throw new Error('Failed to fetch identity providers');
  return res.json();
}
