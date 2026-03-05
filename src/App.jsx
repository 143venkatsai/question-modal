import React from "react";
import { ThemeProvider, createGlobalStyle } from "styled-components";
import {
  BrowserRouter as Router,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";
import { useSelector } from "react-redux";
import { LIGHT_THEME, DARK_THEME } from "./theme";
import HomePage from "./pages/Home/HomePage";
import MCQPage from "./pages/MCQ/MCQPage";
import CodingPage from "./pages/Coding/CodingPage";
import SQLPage from "./pages/SQL/SQLPage";

const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    background: ${({ theme }) => theme.body.primary.base};
    color: ${({ theme }) => theme.text.primary};
    font-family: "Work Sans", sans-serif;
  }

  #root {
    min-height: 100vh;
    background: ${({ theme }) => theme.body.primary.base};
  }
`;

function App() {
  const { name } = useSelector((state) => state.theme);

  return (
    <ThemeProvider theme={name === "LIGHT" ? LIGHT_THEME : DARK_THEME}>
      <GlobalStyle />
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/mcq" element={<MCQPage />} />
          <Route path="/coding" element={<CodingPage />} />
          <Route path="/sql" element={<SQLPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
