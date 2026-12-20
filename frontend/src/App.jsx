import { ThemeProvider } from '@emotion/react'
import { CssBaseline } from '@mui/material'
import { Outlet } from 'react-router'
import { theme } from './theme'

export default function App() {
  return (
    <div className='app-container'>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Outlet />
      </ThemeProvider>
    </div>
  )
}

