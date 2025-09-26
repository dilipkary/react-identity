// Centralized API endpoints for IdentityServer Admin
export const API_BASE_URL = 'https://localhost:44302';
export const API_ENDPOINTS = {
  users: `${API_BASE_URL}/api/Users`,
  clients: `${API_BASE_URL}/api/Clients`,
  roles: `${API_BASE_URL}/api/Roles`,
  identityResources: `${API_BASE_URL}/api/IdentityResources`,
  apiResources: `${API_BASE_URL}/api/ApiResources`,
  apiScopes: `${API_BASE_URL}/api/ApiScopes`,
  identityProviders: `${API_BASE_URL}/api/IdentityProviders`,
  keys: `${API_BASE_URL}/api/Keys`,
  logs: `${API_BASE_URL}/api/Logs`,
  persistedGrants: `${API_BASE_URL}/api/PersistedGrants`,
};
