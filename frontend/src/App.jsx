
import AppRouter from './app.routes.jsx';
import { AuthProvider } from './features/auth/auth.context.jsx';

const App = () => {
  return (
    <AuthProvider>
    < >
      <AppRouter/>
    </>
    </AuthProvider>
  )
}

export default App
