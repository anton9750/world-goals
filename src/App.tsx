import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "styled-components";
import { Footer } from "./components/Footer/Footer";
import { Header } from "./components/Header/Header";
import { Main } from "./components/Main/Main";
import { PageTitle } from "./components/PageTitle/PageTitle";
import { Router } from "./router/Router";
import { GlobalStyle } from "./styled/Global.styled";
import { theme } from "./styled/Theme.styled";
import { LikeButton } from "./components/likeButton/likeButton";



function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ThemeProvider theme={theme}>
        <GlobalStyle />
        <Header />
        <PageTitle />
        <LikeButton>
          
        </LikeButton>
        <Main>
          <Router />
        </Main>
        <Footer />
      </ThemeProvider>
    </BrowserRouter>
  );
}
export default App;
