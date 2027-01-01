"use client";

import { useEffect, useState } from "react";
import { Icone } from "./icones";

export function BoutonTheme() {
  const [sombre, setSombre] = useState(false);

  useEffect(() => {
    setSombre(document.documentElement.dataset.theme === "sombre");
  }, []);

  function basculer() {
    const valeur = sombre ? "clair" : "sombre";
    document.documentElement.dataset.theme = valeur;
    try { localStorage.setItem("theme", valeur); } catch {}
    setSombre(!sombre);
  }

  return (
    <div className="theme">
      <Icone nom="soleil" />
      <button type="button" role="switch" aria-checked={sombre} aria-label="Mode sombre" onClick={basculer} />
    </div>
  );
}
