import './App.css';
import RouterConfig from './routes/RouterConfig';
import { UserProvider } from './context/UserContext';

function App() {
  return (
      <UserProvider>
          <RouterConfig>

          </RouterConfig>
      </UserProvider>

  );
}

export default App;
