import styled from "styled-components";
export const PageContent = styled.div`
  max-width: 650px;
  h2 {
    font-size: 16px;
    margin-bottom: 8px;
  }
  p {
    line-height: 1.4;
  }
  label {
    display: grid;
    grid-template-columns: 75px 1fr;
    gap: 8px;
    align-items: start;
    margin-bottom: 8px;
  }
  input,
  textarea {
    border: 1px solid #d6d6d6;
    padding: 5px;
    width: 100%;
  }
  textarea {
    min-height: 90px;
    resize: vertical;
  }
  button {
    margin-left: 83px;
    border: 0;
    background: #eee;
    padding: 5px 13px;
    cursor: pointer;
  }
`;
