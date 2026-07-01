import { BrowserRouter } from 'react-router-dom';
import { DemoProvider } from './store/DemoContext';
import { ToastProvider } from './components/ui/Toast';
import { AppRoutes } from './routes/AppRoutes';

export default function App() {
  return (
    <DemoProvider>
      <ToastProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </ToastProvider>
    </DemoProvider>
  );
}
