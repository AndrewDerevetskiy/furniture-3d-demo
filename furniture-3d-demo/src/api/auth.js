export async function login(username, password) {
  return { username, role: "buyer" };
}

export async function register(username, password, role) {
  return { username, role };
}
