import { AppIcon, IconName } from '@/core/appicon'
import { Box, Paper, Stack, Typography } from '@mui/material'
import CustomizeCheckbox from '../checkbox'

export default function SelectPanel({
  header,
  detail,
  selected = true,
  icon,
  onSelect
}: {
  header: string
  detail: string
  selected?: boolean
  icon: string
  onSelect?: () => void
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
        })
      })}
    >
      <Stack direction='row' justifyContent='space-between' alignItems='center' onClick={onSelect}>
        <Stack gap={2} direction='row'>
          <AppIcon name={icon as IconName} size={20} colors={selected ? '#E24744' : ''} />
          <Stack gap='2px'>
            <Typography textTransform='capitalize' color={selected ? 'secondary' : ''} fontWeight={600}>
              {header}
            </Typography>
            <Typography color={selected ? 'secondary' : 'textDisabled'}>{detail}</Typography>
          </Stack>
        </Stack>

        <CustomizeCheckbox
          checked={selected}
          onClick={onSelect}
          icon={<Box bgcolor='transparent' borderRadius='1000px' width='12px' height='12px' />}
        />
      </Stack>
    </Paper>
  )
}
