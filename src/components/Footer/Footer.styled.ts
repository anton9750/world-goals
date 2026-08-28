import styled from "styled-components";
export const FooterStyled = styled.footer`
  position: relative;
  overflow: hidden;
  color: #fff;
  background: #007bab;
  padding: 34px max(30px, calc((100% - 850px) / 2));
  min-height: 260px;
  .map {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    opacity: 1;
  }
  .content {
    position: relative;
    display: grid;
    grid-template-columns: 1.25fr 1fr;
    gap: 45px;
    max-width: 850px;
    margin: auto;
  }
  h2 {
    font-size: 11px;
    margin: 0 0 10px;
    letter-spacing: 0.02em;
  }
  p {
    max-width: 325px;
    font-size: 12px;
    line-height: 1.5;
  }
  form {
    display: flex;
    margin: 8px 0 14px;
  }
  input {
    height: 21px;
    width: 180px;
    border: 0;
    padding: 4px;
  }
  button {
    border: 0;
    font-size: 10px;
    cursor: pointer;
  }
  strong {
    font-size: 9px;
  }
  .logos {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 7px;
    margin-bottom: 16px;
  }
  .logos img {
    max-height: 48px;
    max-width: 190px;
  }
  .logos img:nth-child(3) {
    width: 190px;
  }
  .danida {
    height: 55px;
  }
  @media (max-width: 600px) {
    .content {
      grid-template-columns: 1fr;
      gap: 24px;
    }
  }
`;
