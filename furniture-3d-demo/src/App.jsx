import React, { useState } from "react";
import { AuthForm } from "./AuthForm";
import { BuyerDashboard } from "./BuyerDashboard";
import { SellerDashboard } from "./SellerDashboard";
import { DesignerDashboard } from "./DesignerDashboard";

export default function App() {
  const [user, setUser] = useState(null);

  if (!user) return <AuthForm onAuth={setUser} />;

  if (user.role === "buyer") return <BuyerDashboard />;
  if (user.role === "seller") return <SellerDashboard />;
  if (user.role === "designer") return <DesignerDashboard />;

  return <p>Невідома роль</p>;
}
