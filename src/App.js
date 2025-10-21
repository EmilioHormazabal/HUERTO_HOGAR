import './App.css';
import RouterConfig from './routes/RouterConfig';
import { UserProvider } from './contexts/UserContext';

function App() {
  return (
      <UserProvider>
          <RouterConfig>

          </RouterConfig>
      </UserProvider>

  );
}

export default App;
