import Router from './Router';
import { ThemeProvider } from '@front-end/ui'; 
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <ThemeProvider defaultTheme="light">
      <Router />
      
      <ToastContainer position="top-right" theme="colored" style={{ zIndex: 999999 }} />
    </ThemeProvider>
  );
}

export default App;