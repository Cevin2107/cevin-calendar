import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from './theme';
import CalendarPage from './CalendarPage';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <CalendarPage />
    </ThemeProvider>
  );
}

export default App;
