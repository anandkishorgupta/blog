
import { createToken } from "./jwt";

const BASE_URL = "https://jsonplaceholder.typicode.com";

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    throw new Error(`Request failed (${res.status})`);
  }
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}


export async function loginRequest({ username, password }) {
  if (!username || !password) {
    throw new Error("Username and password are required.");
  }
  const users = await request("/users");
  const user = users.find(
    (u) => u.username.toLowerCase() === username.toLowerCase()
  );
  if (!user) {
    throw new Error("Invalid credentials. Try username: Bret");
  }
  const token = createToken(user);
  return { token, user };
}

// Registers a user. JSONPlaceholder fakes the POST, so we build the user locally.
export async function registerRequest({ name, username, email, password }) {
  if (!name || !username || !email || !password) {
    throw new Error("All fields are required.");
  }
  const created = await request("/users", {
    method: "POST",
    body: JSON.stringify({ name, username, email }),
  });
  const user = {
    id: created?.id || Date.now(),
    name,
    username,
    email,
  };
  const token = createToken(user);
  return { token, user };
}

/* ------------------------------- Posts CRUD ------------------------------ */

export function fetchPostsRequest() {
  return request("/posts?_limit=100");
}

export function fetchPostRequest(id) {
  return request(`/posts/${id}`);
}

export function createPostRequest(data) {
  return request("/posts", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updatePostRequest(id, data) {
  return request(`/posts/${id}`, {
    method: "PUT",
    body: JSON.stringify({ id, ...data }),
  });
}

export function deletePostRequest(id) {
  return request(`/posts/${id}`, { method: "DELETE" });
}
