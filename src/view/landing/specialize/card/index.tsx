import { Box, Button, Paper as MuiPaper, Stack, styled, Typography } from '@mui/material'

const Paper = styled(MuiPaper)({
  width: '100%',
  height: '100%'
})

interface SpecializeCardProps {
  img: string
  description: string
  bgColor: string
  title: string
}

export default function SpecializeCard(props: SpecializeCardProps) {
  const { img, description, bgColor, title } = props

  return (
    <Paper>
      <Box
        paddingTop={5}
        display='flex'
        justifyContent='center'
        sx={{
          background: bgColor,
          borderTopLeftRadius: '18px',
          borderTopRightRadius: '18px'
        }}
      >
        <Box src={img} component='img' />
      </Box>
      <Stack padding={4} gap={3}>
        <Typography variant='h3'>{title}</Typography>
        <Typography variant='h6' color='textDisabled'>
          {description}
        </Typography>
        <Button size='large' color='secondary'>
          Start Now
        </Button>
      </Stack>
    </Paper>
  )
}
