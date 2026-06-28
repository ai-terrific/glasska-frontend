import { IconButton, useColorScheme } from '@mui/material'
import { AppIcon } from '../appicon'

export default function ColorModeButton() {
  const { mode, setMode, systemMode } = useColorScheme()

  const handleMode = () => {
    if ((systemMode || mode) === 'dark') {
      setMode('light')
    } else {
      setMode('dark')
    }
  }

  return (
    <IconButton onClick={handleMode}>
      <AppIcon name={mode === 'dark' ? 'sun' : 'moon'} size={16} />
    </IconButton>
  )
}
