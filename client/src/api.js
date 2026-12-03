// Every call to our server goes through here. It adds the login token,
// turns the answer into JSON and throws an Error with the server's message when something fails.
export async function api(path, method = 'GET', body = null) {
  const options = { method: method, headers: {} };

  const token = localStorage.getItem('token');
  if (token) {
    options.headers.Authorization = 'Bearer ' + token;
  }
  if (body) {
    options.headers['Content-Type'] = 'application/json';
    options.body = JSON.stringify(body);
  }

  let response;
  try {
    response = await fetch('/api' + path, options);
  } catch (error) {
    throw new Error('We could not reach the server.');
  }

  // The token expired or is wrong: forget it and go back to the login screen.
  if (response.status === 401 && token) {
    logout();
    return;
  }

  // 204 means "done" with nothing to read.
  if (response.status === 204) {
    return null;
  }

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || 'Something went wrong.');
  }
  return data;
}

// After login, register or a profile change we keep the token and the user in the browser,
// so the session survives closing the tab.
export function saveSession(token, user) {
  if (token) {
    localStorage.setItem('token', token);
  }
  localStorage.setItem('user', JSON.stringify(user));
}

export function getUser() {
  return JSON.parse(localStorage.getItem('user'));
}

export function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = '/login';
}

export const CITY_NAMES = { gdl: 'Guadalajara', zap: 'Zapopan' };

export const CATEGORIES = ['PET', 'Glass', 'Aluminium', 'Cardboard', 'Paper', 'Organic', 'Electronics', 'Hazardous'];
