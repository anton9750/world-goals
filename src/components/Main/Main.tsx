import type { ReactNode } from "react";
import { MainStyled } from "./Main.styled";
type MainProps = { children: ReactNode };
export const Main = ({ children }: MainProps) => (
  <main>
    <MainStyled>{children}</MainStyled>
  </main>
);
