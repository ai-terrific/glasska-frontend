import { headerNavs } from '@/constants'
import { Box, Stack, styled, Typography } from '@mui/material'
import { Link } from 'react-router-dom'

const LandingSidebarBox = styled(Box)(({ theme }) => ({
  padding: '24px 20px',
  backgroundColor: theme.palette.warning.main
}))

export default function LandingSidebar() {
  return (
    <LandingSidebarBox>
      <Stack gap={3}>
        {headerNavs.map((item, index) => (
          <Stack component='li' key={`index-${index}`}>
            <Typography
              variant='subtitle1'
              component={Link}
              to={item.link}
              textTransform='capitalize'
              textAlign='center'
              color='primary.main'
            >
              {item.title}
            </Typography>
          </Stack>
        ))}
      </Stack>
    </LandingSidebarBox>
  )
}
