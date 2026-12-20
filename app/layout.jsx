import "./globals.css";
import "./clinical-theme.css";
import "./components/digital-twin.css";
import "./theme-variants.css";
import { ThemeProvider } from "./components/ThemeProvider.jsx";

export const metadata = {
  title: "Rimjhim Dasgupta — Clinical Data & Systems",
  description: "Rimjhim Dasgupta works at the intersection of clinical data, quality systems and operational excellence.",
};

export default function RootLayout({ children }) {
  return <html lang="en" data-theme="clinical"><body><ThemeProvider>{children}</ThemeProvider></body></html>;
}
