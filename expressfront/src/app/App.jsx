import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "../features/auth/model/AuthContext";
import AppRoutes from "./routes";
import { LanguageProvider } from "../shared/i18n/LanguageContext";
import LanguageSwitcher from "../shared/i18n/LanguageSwitcher";

export default function App() {
  return (
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <LanguageProvider>
        <AuthProvider>
          <LanguageSwitcher />
          <AppRoutes />
        </AuthProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}
