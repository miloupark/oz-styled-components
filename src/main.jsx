import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./styles/GlobalStyle.js";
import { theme } from "./styles/theme.js";
import { ThemeProvider } from "styled-components";
import { GlobalStyle } from "./styles/GlobalStyle.js";

ReactDOM.createRoot(document.getElementById("root")).render(
  <ThemeProvider theme={theme}>
    <GlobalStyle />
    <App />
  </ThemeProvider>
);
