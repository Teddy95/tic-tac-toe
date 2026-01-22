import { TicTacToe } from './components/TicTacToe';
import { LanguageProvider } from './i18n/LanguageContext';
import './App.css';

function App() {
  return (
    <LanguageProvider>
      <div className="app">
        <TicTacToe />
      </div>
    </LanguageProvider>
  );
}

export default App;
