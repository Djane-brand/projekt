import { Link, useParams } from "react-router-dom";
import { people } from "../data/personnel.js";
import NotFound from "./NotFound.jsx";

function Person() {
  // Z adresy /o-nas/jakub vezme "jakub"
  const { slug } = useParams();
  const person = people.find((p) => p.slug === slug);

  if (!person) return <NotFound />;

  return (
    <>
      <header className="micro_header">
        <Link to="/" className="micro_logo">
          <img src="/brand-logos/logoweb.png" alt="Djané" />
        </Link>
        <p className="micro_title">Projekt Djané – {person.name}</p>
        <Link to="/o-nas" className="micro_back">zpět</Link>
      </header>

      <main className="person">
        <img className="person_photo" src={person.photo} alt={person.name} />
        <h1>{person.name}</h1>
        <p className="person_role">{person.role}</p>
        <p>{person.intro}</p>
        <ul>
          {person.bullets.map((text) => <li key={text}>{text}</li>)}
        </ul>
        {person.paragraphs.map((text) => <p key={text}>{text}</p>)}
        <Link to="/" className="person_home">zpět na hlavní stránku</Link>
      </main>
    </>
  );
}

export default Person;