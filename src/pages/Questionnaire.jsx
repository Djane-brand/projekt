import { useState } from "react";

const STORAGE_KEY = "dotaznikOdpovedi"; // pod tímto názvem jsou data v localStorage
const MAX_SUBMISSIONS = 3;              // max. odeslání z jednoho prohlížeče

// maximální délky textů
const LIMIT = { name: 50, email: 50, source: 200, long: 500 };

const genders = ["muž", "žena", "jiné", "nechci uvádět"];

// otázky 5 až 8 (hvězdičky)
const starQuestions = [
  { key: "5. Úvodní strana", text: "Přijde Vám úvodní strana dostatečně chytlavá?" },
  { key: "6. Funkčnost webu", text: "Je dle vaší zkušenosti web funkční?" },
  { key: "7. Celkový dojem", text: "Jak na Vás web celkově působí?" },
  { key: "8. Nabídka", text: "Je podle Vás nabídka dostatečná?" },
];

/* ---------- čištění vstupu: nepovolené znaky se smažou ---------- */

// jméno: písmena, mezera, apostrof, pomlčka
function cleanName(value) {
  return value.replace(/[^\p{L}\s'-]/gu, "").slice(0, LIMIT.name);
}

// e-mail: jen znaky běžné v e-mailové adrese
function cleanEmail(value) {
  return value.replace(/[^a-zA-Z0-9@._+-]/g, "").slice(0, LIMIT.email);
}

// volný text: písmena, čísla, mezery a základní interpunkce
function cleanText(value, max) {
  return value.replace(/[^\p{L}\p{N}\s.,!?:()'-]/gu, "").slice(0, max);
}

/* ---------- pomocné funkce ---------- */

function starsToText(count) {
  if (count === 1) return "1 hvězdička";
  if (count < 5) return `${count} hvězdičky`;
  return "5 hvězdiček";
}

function readResponses() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(data) ? data : [];
  } catch {
    return []; // poškozená data → začneme znovu
  }
}

function Questionnaire() {
  // všechny odpovědi z textových polí a pohlaví v jednom objektu
  const [form, setForm] = useState({
    name: "",
    gender: "",
    email: "",
    source: "",
    missing: "",
    wanted: "",
  });
  const [ratings, setRatings] = useState([0, 0, 0, 0]);
  const [trap, setTrap] = useState(""); // past na roboty
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  // změní jednu odpověď, ostatní nechá
  function update(field, value) {
    setForm({ ...form, [field]: value });
  }

  function setRating(index, value) {
    setRatings(ratings.map((r, i) => (i === index ? value : r)));
  }

  // vrátí text chyby, nebo "" když je vše v pořádku
  function validate() {
    if (form.name.trim().length < 2) return "Vyplňte prosím jméno.";
    if (!form.gender) return "Vyberte prosím pohlaví.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) {
      return "Zadejte e-mail ve tvaru jmeno@domena.cz.";
    }
    if (ratings.includes(0)) return "Ohodnoťte prosím otázky 5 až 8.";
    return "";
  }

  function handleSubmit(event) {
    event.preventDefault();

    // skryté pole vyplní jen robot
    if (trap) return;

    const problem = validate();
    if (problem) {
      setError(problem);
      return;
    }

    const responses = readResponses();
    if (responses.length >= MAX_SUBMISSIONS) {
      setError("Dotazník už byl z tohoto prohlížeče odeslán 3×.");
      return;
    }

    const record = {
      "1. Jméno": form.name.trim(),
      "2. Pohlaví": form.gender,
      "3. E-mail": form.email,
      "4. Jak jste se o nás dozvěděli": form.source.trim(),
    };
    starQuestions.forEach((question, i) => {
      record[question.key] = starsToText(ratings[i]);
    });
    record["9. Co jste nenašli"] = form.missing.trim();
    record["10. Jaký produkt chcete"] = form.wanted.trim();
    record["Odesláno"] = new Date().toLocaleString("cs-CZ");

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...responses, record]));
    } catch {
      setError("Odpověď se nepodařilo uložit. Zkuste to prosím znovu.");
      return;
    }

    setError("");
    setSent(true);
  }

  // jedno textové pole s popiskem (otázky 4, 9 a 10)
  function textQuestion(field, label, max) {
    return (
      <li>
        <label htmlFor={field}>{label}</label>
        <input
          id={field}
          className="dotaznik_input"
          type="text"
          maxLength={max}
          value={form[field]}
          onChange={(e) => update(field, cleanText(e.target.value, max))}
        />
      </li>
    );
  }

  return (
    <main className="dotaznik">
      <div className="dotaznik_form">
        <h1>
          Do<span className="font-alt">t</span>azník
        </h1>

        {sent ? (
          <p role="status">Děkujeme, vaše odpovědi jsou uložené.</p>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <ol>
              <li>
                <label htmlFor="name">Vaše Jméno</label>
                <input
                  id="name"
                  className="dotaznik_input"
                  type="text"
                  placeholder="Jméno a příjmení"
                  maxLength={LIMIT.name}
                  value={form.name}
                  onChange={(e) => update("name", cleanName(e.target.value))}
                />
              </li>

              <li>
                <span>Vaše pohlaví</span>
                {genders.map((gender) => (
                  <label key={gender} className="dotaznik_radio">
                    <input
                      type="radio"
                      name="gender"
                      checked={form.gender === gender}
                      onChange={() => update("gender", gender)}
                    />
                    {gender}
                  </label>
                ))}
              </li>

              <li>
                <label htmlFor="email">Váš e-mail</label>
                <input
                  id="email"
                  className="dotaznik_input"
                  type="text"
                  inputMode="email"
                  maxLength={LIMIT.email}
                  value={form.email}
                  onChange={(e) => update("email", cleanEmail(e.target.value))}
                />
              </li>

              {textQuestion("source", "Jak jste se o nás dozvěděli?", LIMIT.source)}

              {starQuestions.map((question, index) => (
                <li key={question.key}>
                  <span>{question.text}</span>
                  <div className="dotaznik_stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        aria-label={`${star} z 5`}
                        aria-pressed={star === ratings[index]}
                        className={star <= ratings[index] ? "active" : ""}
                        onClick={() => setRating(index, star)}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </li>
              ))}

              {textQuestion("missing", "Co jste u nás na webu nenašli?", LIMIT.long)}
              {textQuestion("wanted", "Jaký produkt byste rádi u nás viděli?", LIMIT.long)}
            </ol>

            <input
              className="dotaznik_trap"
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={trap}
              onChange={(e) => setTrap(e.target.value)}
            />

            {error && <p className="dotaznik_error" role="alert">{error}</p>}

            <button type="submit" className="dotaznik_submit">
              Odeslat
            </button>
          </form>
        )}
      </div>

      {/* tmavý tvar a na něm fotka */}
      <div className="dotaznik_visual">
        <img className="dotaznik_shape" src="../../public/images/background/Vector 4.png" alt="" />
        <img className="dotaznik_photo" src="../../public/images/products/dotaznik-img 2.jpg" alt="Modelka v tričku Djané" />
      </div>
    </main>
  );
}

export default Questionnaire;