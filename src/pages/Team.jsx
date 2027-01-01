import { Link } from "react-router-dom";
import { people } from "../data/personnel.js";

function Team() {
  return (
    <main className="team">
      <img className="team_paper" src="/images/shapes/paper-team.png" alt="" />

      <h1 className="team_title">O nás</h1>
      <p className="team_subtitle">Náš tým</p>

      <div className="team_grid">
        {people.map((person) => (
          <Link key={person.slug} to={`/o-nas/${person.slug}`} className="team_card">
            <img src={person.photo} alt={person.name} />
            <h2>{person.name}</h2>
            <p>{person.role}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}

export default Team;