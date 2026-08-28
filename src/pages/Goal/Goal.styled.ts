import styled from "styled-components";
export const GoalStyled = styled.article`
  max-width: 600px;
  h2 {
    font-size: 17px;
  }

  .subtitle {
    font-size: 14px;
    font-weight: bold;
  }

  .video {
    height: 250px;
    background: #e5243b;
    position: relative;
    overflow: hidden;
    color: #fff;
    display: grid;
    place-items: center;
    margin: 14px 0;
  }

  .video img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.82;
  }

  /* Make the embedded video fill the entire video container. */
  .video iframe {
    width: 100%;
    height: 100%;
    border: 0;
  }
    
  .video span {
    position: relative;
    border: 2px solid white;
    border-radius: 50%;
    width: 55px;
    height: 55px;
    display: grid;
    place-items: center;
    font-size: 22px;
  }

  .video p {
    position: absolute;
    bottom: 6px;
    left: 12px;
    margin: 0;
  }

  p {
    line-height: 1.4;
  }

  .back {
    display: inline-block;
    margin-top: 8px;
    color: ${({ theme }) => theme.colors.darkBlue};
    font-weight: bold;
  }

.goals {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 6px;
  margin-top: 24px;
}

.goals img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  aspect-ratio: 1 / 0.9;
}

.goals a {
  transition: transform 0.15s ease;
}

.goals a:hover {
  transform: scale(1.03);
}

@media (max-width: 600px) {
  .goals {
    grid-template-columns: repeat(3, 1fr);
  }
}

.description {
  font-size: 14px;
}
`;