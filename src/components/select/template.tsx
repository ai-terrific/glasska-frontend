import { Box, Paper, Stack } from '@mui/material'

import CustomizeCheckbox from '../checkbox'

export default function SelectPanelTemplate({
  selected = true,
  onSelect,
  position,
  children
}: {
  selected?: boolean
  onSelect?: () => void
  position: 'start' | 'end'
  children: React.ReactNode
}) {
  return (
    <Paper
      elevation={0}
      sx={theme => ({
        padding: '16px',
        backgroundColor: selected ? theme.palette.secondary.light : '',
        borderColor: selected ? theme.palette.secondary.main : '',
        ':hover': {
          cursor: 'pointer'
        },
        ...theme.applyStyles('dark', {
          backgroundColor: selected ? theme.palette.secondary.light : '#1D1D1F'
        }),
        boxShadow: 'none'
      })}
    >
      <Stack direction={position === 'start' ? 'row' : 'row-reverse'} alignItems='center' onClick={onSelect} gap={1}>
        <CustomizeCheckbox
          checked={selected}
          onClick={onSelect}
          icon={<Box bgcolor='transparent' borderRadius='1000px' width='12px' height='12px' />}
        />
        {children}
      </Stack>
    </Paper>
  )
}
