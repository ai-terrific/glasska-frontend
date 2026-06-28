import { AppIcon } from '@/core/appicon'
import {
  Box,
  Checkbox,
  FormControlLabel,
  Grid2,
  IconButton,
  InputBase,
  Paper as MuiPaper,
  Stack,
  styled,
  Typography
} from '@mui/material'

const Paper = styled(MuiPaper)(({ theme }) => ({
  borderColor: '#ececec',
  boxShadow: 'none',
  ...theme.applyStyles('dark', {
    borderColor: '#262628'
  })
}))

const ParentPaper = styled(Paper)({
  backgroundColor: '#f3f3f3',
  borderRadius: '16px'
})

const ChildPaper = styled(Paper)({
  backgroundColor: '#fff',
  borderRadius: '16px',
  padding: '12px'
})

export default function ItemRow({ img, title }: { img: string; title: string }) {
  return (
    <ParentPaper>
      <ChildPaper>
        <Grid2 container spacing={1}>
          <Grid2 size={6}>
            <Stack direction='row' alignItems='center' gap={1}>
              <Box component='img' src={img} width='28px' borderRadius='4px' />
              <Typography variant='body1'>{title}</Typography>
            </Stack>
          </Grid2>

          <Grid2 size={3}>
            <InputBase
              value='Raw Card Grading'
              endAdornment={<AppIcon name='down' width={9} height={5} />}
              size='small'
            />
          </Grid2>

          <Grid2 size={2}>
            <InputBase
              placeholder='0'
              startAdornment={
                <Typography color='textDisabled' variant='body2'>
                  $
                </Typography>
              }
              size='small'
            />
          </Grid2>

          <Grid2 size={1}>
            <IconButton
              color='secondary'
              size='small'
              sx={theme => ({
                border: '1px solid',
                borderColor: theme.palette.secondary.main
              })}
            >
              <AppIcon name='trash' size={18} />
            </IconButton>
          </Grid2>
        </Grid2>
      </ChildPaper>

      <Stack gap={3} direction='row' padding='8px 12px' alignItems='center'>
        <Typography variant='caption' color='textDisabled'>
          Adv.Options:
        </Typography>

        <FormControlLabel control={<Checkbox />} label='Encapsulate all if altered' />
        <FormControlLabel control={<Checkbox />} label='Oversized item' />
        <FormControlLabel control={<Checkbox />} label='Authentic' />
      </Stack>
    </ParentPaper>
  )
}
