import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import AppLayout from './components/Layout/AppLayout';
import './styles/global.css';

function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <AppLayout />
      </ThemeProvider>
    </LanguageProvider>
  );
}

export default App;
