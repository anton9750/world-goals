import { Link } from "react-router-dom";
import logo from "../../assets/images/17goals/fn-verdensmaal-ikon-logo.png";
import map from "../../assets/images/worldmap.png";
import { ContentWrapper } from "../../components/ContentWrapper/ContentWrapper";
import { goals } from "../../data/goals";
import { goals as sdgGoals } from "../../data/sdg";
import { HomeStyled } from "./Home.styled";

const stats = [
  ["17", "Verdensmål"],
  ["169", "Delmål"],
  ["193", "Medlemslande"],
  ["2030", "Deadline"],
];

const nextLinks = [
  ["/undervisning", "Undervisning", "Øvelser til gymnasiet"],
  ["/byg-dit-eget-maal", "Byg dit eget mål", "Sæt dine egne delmål"],
  ["/faq", "FAQ", "Svar på de store spørgsmål"],
];

export const Home = () => (
  <ContentWrapper
    pagetitle="FN's Verdensmål for bæredygtig udvikling"
    description="Læs om FN's 17 Verdensmål for bæredygtig udvikling og de 169 delmål."
  >
    <HomeStyled>
      <section className="hero">
        <img className="hero-map" src={map} alt="" />
        <div className="hero-inner">
          <p className="eyebrow">FN's Verdensmål · Agenda 2030</p>
          <h2>En plan for mennesker og planeten</h2>
          <p className="lead">
            17 mål. 169 delmål. Vedtaget af verdens ledere i 2015 — og stadig
            den mest ambitiøse dagsorden for bæredygtig udvikling.
          </p>
          <a className="hero-cta" href="#maal">
            Udforsk de 17 mål
          </a>
        </div>
        <div className="color-bar" aria-hidden="true">
          {sdgGoals.map((goal) => (
            <span key={goal.id} style={{ background: `#${goal.color}` }} />
          ))}
        </div>
      </section>

      <section className="stats" aria-label="Nøgletal">
        <div className="stats-inner">
          {stats.map(([value, label]) => (
            <article key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="intro">
        <div className="intro-copy">
          <h2>Hvad er FN's Verdensmål for bæredygtig udvikling?</h2>
          <p>
            FN's Verdensmål for bæredygtig udvikling blev vedtaget af verdens
            stats- og regeringsledere på FN topmødet i New York den 25.
            september 2015. Det markerede en hidtil uset ambitiøs og
            transformativ udviklingsdagsorden. Målene trådte i kraft den 1.
            januar 2016 og skal frem til 2030 sætte os kurs mod en mere
            bæredygtig udvikling for både mennesker og planeten, vi bor på.
          </p>
          <h2>De 17 verdensmål</h2>
          <p>
            Verdensmålene udgør 17 konkrete mål og 169 delmål, som forpligter
            alle FN's 193 medlemslande til helt at afskaffe fattigdom og sult i
            verden, reducere uligheder, sikre god uddannelse og bedre sundhed
            til alle, anstændige jobs og mere bæredygtig økonomisk vækst.
          </p>
          <p>
            De fokuserer ligeledes på at fremme fred og sikkerhed og stærke
            institutioner, og på at styrke internationale partnerskaber.
          </p>
          <p>
            Den nye dagsorden anerkender således, at social, økonomisk og
            miljømæssig udvikling, fred, sikkerhed og internationalt samarbejde
            er tæt forbundne, og at det kræver en integreret indsats at opnå
            holdbare udviklingsresultater.
          </p>
        </div>
        <aside className="pullquote">
          <p>
            FN's Verdensmål består af 17 mål og 169 delmål og er den til dato
            mest ambitiøse globale udviklingsdagsorden.
          </p>
        </aside>
      </section>

      <section className="goals-area" id="maal">
        <div className="goals-content">
          <p className="eyebrow">Klik på et mål og gå i dybden</p>
          <h2 className="goals-title">
            FN's 17 verdensmål for bæredygtig udvikling
          </h2>
          <section className="goals">
            {goals.map((goal) => (
              <Link className="goal-tile" to={`/maal/${goal.id}`} key={goal.id}>
                <img src={goal.image} alt={goal.title} />
                <span className="goal-name">
                  {goal.id}. {goal.title}
                </span>
              </Link>
            ))}
            <img className="sdg-logo" src={logo} alt="FN's Verdensmål" />
          </section>
        </div>
      </section>

      <section className="next">
        <div className="next-inner">
          <h2>Gå videre</h2>
          <div className="next-grid">
            {nextLinks.map(([to, title, text]) => (
              <Link to={to} key={to}>
                <span className="next-title">{title}</span>
                <span className="next-text">{text}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </HomeStyled>
  </ContentWrapper>
);
