import { useState, useEffect } from "react";

// rok, měsíc (počítá se od 0, leden = 0), den, hodina, minuta
const DROP_DATE = new Date(2027, 0, 22, 0, 0);

// Z čísla 5 udělá "05"
function two(number) {
  return String(number).padStart(2, "0");
}

function Countdown() {
  const [now, setNow] = useState(Date.now());

  // Každou sekundu zjistí aktuální čas
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Zbývající čas v milisekundách, nikdy pod nulou
  const remaining = Math.max(0, DROP_DATE - now);

  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor(remaining / 3600000) % 24;
  const minutes = Math.floor(remaining / 60000) % 60;

  return <p>{two(days)} : {two(hours)} : {two(minutes)}</p>;
}

export default Countdown;