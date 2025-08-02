import ReactDOM from 'react-dom/client';
import './index.css';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import ErrorBoundary from './components/ErrorBoundary'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './pages/Home';
import PropertyDetail from './pages/PropertyDetail';

const router = createBrowserRouter([
  { path: '/', element: <Home /> },
  { path: '/property/:id', element: <PropertyDetail /> },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <ErrorBoundary>
    <RouterProvider router={router} />
    </ErrorBoundary>
  </Provider>
);
