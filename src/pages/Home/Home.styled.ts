import styled from "styled-components";

export const HomeStyled = styled.div`
  font-family: "Libre Franklin", Arial, Helvetica, sans-serif;
  font-size: 16px;
  color: ${({ theme }) => theme.colors.text};
  margin: -24px -25px -45px;

  .eyebrow {
    margin: 0 0 12px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.22em;
    text-transform: uppercase;
  }

  h2 {
    font-family: "Fraunces", Georgia, "Times New Roman", serif;
    font-weight: 600;
    letter-spacing: -0.03em;
    line-height: 1.15;
  }

  .hero {
    position: relative;
    overflow: hidden;
    color: ${({ theme }) => theme.colors.cream};
    background: ${({ theme }) => theme.colors.navy};
    padding: 72px 25px 64px;
  }

  .hero-map {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 30%;
    opacity: 0.22;
    pointer-events: none;
  }

  .hero-inner {
    position: relative;
    z-index: 1;
    max-width: 720px;
    margin: 0 auto;
  }

  .hero .eyebrow {
    color: ${({ theme }) => theme.colors.blue};
  }

  .hero h2 {
    margin: 0 0 18px;
    font-size: clamp(2.4rem, 6vw, 4.4rem);
    font-weight: 500;
    max-width: 14ch;
  }

  .lead {
    max-width: 42ch;
    margin: 0 0 28px;
    font-size: 1.05rem;
    line-height: 1.55;
    color: #d8e2ea;
  }

  .hero-cta {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    background: ${({ theme }) => theme.colors.cream};
    color: ${({ theme }) => theme.colors.navy};
    padding: 12px 20px;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  .hero-cta::after {
    content: "↓";
    font-size: 14px;
  }

  .hero-cta:hover {
    background: ${({ theme }) => theme.colors.blue};
    color: ${({ theme }) => theme.colors.navy};
  }

  .color-bar {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 1;
    display: flex;
    height: 8px;
  }

  .color-bar span {
    flex: 1;
  }

  .stats {
    background: ${({ theme }) => theme.colors.cream};
    border-bottom: 1px solid #e4d9c8;
  }

  .stats-inner {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
    max-width: 850px;
    margin: 0 auto;
    padding: 28px 25px;
  }

  .stats article {
    display: grid;
    gap: 4px;
  }

  .stats strong {
    font-family: "Fraunces", Georgia, serif;
    font-size: clamp(1.8rem, 4vw, 2.6rem);
    font-weight: 600;
    line-height: 1;
    color: ${({ theme }) => theme.colors.navy};
  }

  .stats span {
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #5b6b75;
  }

  .intro {
    display: grid;
    grid-template-columns: minmax(0, 1.4fr) minmax(220px, 0.8fr);
    gap: 48px;
    align-items: start;
    max-width: 850px;
    margin: 0 auto;
    padding: 56px 25px 28px;
  }

  .intro h2 {
    font-size: 1.55rem;
    margin: 0 0 12px;
  }

  .intro-copy h2 + p {
    margin-top: 0;
  }

  .intro-copy h2:not(:first-child) {
    margin-top: 28px;
  }

  .intro p {
    margin: 0 0 16px;
    line-height: 1.65;
    color: #2c3a44;
  }

  .pullquote {
    position: sticky;
    top: 96px;
    padding: 28px 24px;
    background: ${({ theme }) => theme.colors.navy};
    color: ${({ theme }) => theme.colors.cream};
  }

  .pullquote p {
    margin: 0;
    font-family: "Fraunces", Georgia, serif;
    font-size: 1.35rem;
    font-weight: 500;
    line-height: 1.4;
    letter-spacing: -0.02em;
  }

  .goals-area {
    background: ${({ theme }) => theme.colors.navy};
    color: ${({ theme }) => theme.colors.cream};
    margin-top: 28px;
    padding: 56px 25px 64px;
    scroll-margin-top: 72px;
  }

  .goals-content {
    max-width: 850px;
    margin: 0 auto;
  }

  .goals-area .eyebrow {
    color: ${({ theme }) => theme.colors.blue};
    text-align: center;
  }

  .goals-title {
    text-align: center;
    font-size: clamp(1.6rem, 3vw, 2.2rem);
    margin: 0 0 28px;
  }

  .goals {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 8px;
    align-items: stretch;
  }

  .goal-tile,
  .goals > img {
    aspect-ratio: 1 / 1;
  }

  .goal-tile {
    position: relative;
    overflow: hidden;
    display: block;
    background: #0d2436;
  }

  .goal-tile:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.blue};
    outline-offset: 2px;
  }

  .goals img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.35s ease;
  }

  .goal-name {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    padding: 22px 8px 8px;
    background: linear-gradient(transparent, rgba(7, 24, 38, 0.92));
    color: #fff;
    font-size: 10px;
    font-weight: 700;
    line-height: 1.25;
    letter-spacing: 0.02em;
    opacity: 0;
    transform: translateY(8px);
    transition:
      opacity 0.25s ease,
      transform 0.25s ease;
  }

  .goal-tile:hover img,
  .goal-tile:focus-visible img {
    transform: scale(1.06);
  }

  .goal-tile:hover .goal-name,
  .goal-tile:focus-visible .goal-name {
    opacity: 1;
    transform: none;
  }

  .sdg-logo {
    object-fit: cover;
  }

  .next {
    background: ${({ theme }) => theme.colors.cream};
    padding: 48px 25px 56px;
  }

  .next-inner {
    max-width: 850px;
    margin: 0 auto;
  }

  .next h2 {
    font-size: 1.7rem;
    margin: 0 0 20px;
  }

  .next-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
  }

  .next-grid a {
    display: grid;
    gap: 6px;
    padding: 22px 20px;
    background: #fff;
    border: 1px solid #e4d9c8;
    min-height: 120px;
    transition:
      transform 0.2s ease,
      border-color 0.2s ease;
  }

  .next-grid a:hover,
  .next-grid a:focus-visible {
    transform: translateY(-3px);
    border-color: ${({ theme }) => theme.colors.blue};
  }

  .next-title {
    font-family: "Fraunces", Georgia, serif;
    font-size: 1.2rem;
    font-weight: 600;
  }

  .next-text {
    font-size: 14px;
    color: #5b6b75;
  }

  @media (max-width: 760px) {
    .intro {
      grid-template-columns: 1fr;
      gap: 24px;
      padding-top: 40px;
    }

    .pullquote {
      position: static;
    }

    .next-grid {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 600px) {
    .hero {
      padding: 48px 20px 52px;
    }

    .stats-inner {
      grid-template-columns: repeat(2, 1fr);
      gap: 18px 12px;
    }

    .goals {
      grid-template-columns: repeat(3, 1fr);
    }

    .goal-name {
      opacity: 1;
      transform: none;
      font-size: 9px;
      padding: 16px 6px 6px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .goals img,
    .goal-name,
    .next-grid a {
      transition: none;
    }

    .goal-tile:hover img,
    .goal-tile:focus-visible img {
      transform: none;
    }
  }
`;
