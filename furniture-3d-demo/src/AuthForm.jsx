import React, { useState } from "react";
import { login, register } from "./api/auth";

export function AuthForm({ onAuth }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("buyer");
  const [isLogin, setIsLogin] = useState(true);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = isLogin
      ? await login(username, password)
      : await register(username, password, role);
    onAuth(user);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>{isLogin ? "Вхід" : "Реєстрація"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Логін"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {!isLogin && (
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="buyer">Покупець</option>
            <option value="designer">Дизайнер</option>
            <option value="seller">Продавець</option>
          </select>
        )}
        <button type="submit">{isLogin ? "Увійти" : "Зареєструватися"}</button>
      </form>
      <p>
        {isLogin ? "Немає акаунту?" : "Вже маєш акаунт?"}{" "}
        <button onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "Зареєструватися" : "Увійти"}
        </button>
      </p>
    </div>
  );
}
