import React from "react";
import { ArrowLeft } from "lucide-react";

export default function Topbar({ title, onBack }) {
  return (
    <header className="topbar">
      <h3>{title}</h3>
    </header>
  );
}
