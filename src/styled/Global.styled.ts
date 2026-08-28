import { createGlobalStyle } from "styled-components";
export const GlobalStyle = createGlobalStyle`
  * { box-sizing: border-box; }
  html, body { overflow-x: clip; }
  html { scroll-behavior: smooth; }
  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
  }
  body { margin: 0; color: ${({ theme }) => theme.colors.text}; font-family: ${({ theme }) => theme.fonts.main}; font-size: 12px; }
  h1, h2, h3, p { margin-top: 0; } h1, h2, h3 { font-family: ${({ theme }) => theme.fonts.heading}; font-weight: 700; }
  a { color: inherit; text-decoration: none; } button, input, textarea { font: inherit; }
`;
