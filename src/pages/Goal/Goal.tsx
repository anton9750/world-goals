import { Link, useParams } from "react-router-dom";
import { ContentWrapper } from "../../components/ContentWrapper/ContentWrapper";
import { goals } from "../../data/sdg";
import { goals as localGoals } from "../../data/goals"
import { GoalStyled } from "./Goal.styled";

export const Goal = () => {
  const { id } = useParams();

  // Use the URL id to load the matching SDG data.
  const goal = goals.find((item) => item.id === id) || goals[0];
  return (
    <ContentWrapper
      pagetitle={`Mål ${goal.id}: ${goal.title}`}
      description={goal.description}
    >
      <GoalStyled>
        <h2>
          MÅL {goal.id}: {goal.title.toUpperCase()}
        </h2>
        <p className="subtitle">{goal.byline}</p>
        <div className="video">
          <iframe
            src={goal.video_url}
            title={`Video om mål ${goal.id}`}
            allowFullScreen
          />
        </div>
        <p className="description">
         {goal.description}
        </p>

        {/* Keep the local SDG images for navigation between goals. */}
        <section className="goals">
          {localGoals.map((goal) => (
            <Link to={`/maal/${goal.id}`} key={goal.id}>
              <img src={goal.image} alt={goal.title} />
            </Link>
        ))}
        </section>

        <Link className="back" to="/">
          ← Tilbage til verdensmålene
        </Link>
      </GoalStyled>
    </ContentWrapper>
  );
};