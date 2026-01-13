
import './App.css'
import AppRoutes from './routes/app-routes'
import { MantineProvider } from '@mantine/core';
import '@mantine/core/styles.css';
import { Notifications } from '@mantine/notifications';
import '@mantine/notifications/styles.css';
import '@mantine/dates/styles.css';
import '@mantine/carousel/styles.css';
function App() {

  return (
    <MantineProvider>
      <Notifications />
      <AppRoutes />
    </MantineProvider>

  )
}

export default App
