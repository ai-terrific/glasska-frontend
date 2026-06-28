import { Box, Container, Stack, styled, Typography } from '@mui/material'

import { useDeviceType } from '@/hooks/useDeviceType'
import { tracking } from '@/constants/landing'

import TrackingCard from './card'
import TrackingTip from './tip'

const TrackingBox = styled(Box)(({ theme }) => ({
  padding: '100px 200px',
  [theme.breakpoints.down('lg')]: {
    padding: '50px 20px'
  }
}))

export default function Tracking() {
  const { isMobile } = useDeviceType()

  return (
    <Container>
      <TrackingBox>
        <Stack direction={isMobile ? 'column' : 'row'} gap='50px'>
          <Stack gap='12px' maxWidth={isMobile ? '100%' : '400px'}>
            <Typography variant='h1'>Tracking Value</Typography>
            <Typography variant='h6'>
              Hobby love is won with each closing auction and final offer. Enlist free real-time pricing data to time
              the market and curate in-the-moment.
            </Typography>
          </Stack>

          <Stack gap={3}>
            {tracking.map((item, index) => (
              <TrackingCard
                description={item.description}
                detail={item.detail}
                img={item.img}
                header={item.header}
                key={`index-${index}`}
              >
                <Stack component='ul' gap={1}>
                  {item.children.map((child, childId) => (
                    <Stack component='li' key={`index-${childId}`}>
                      <TrackingTip
                        header={child.header}
                        title={child.title}
                        color={child.color}
                        direction={child.direction as 'row' | 'column'}
                      />
                    </Stack>
                  ))}
                </Stack>
              </TrackingCard>
            ))}
          </Stack>
        </Stack>
      </TrackingBox>
    </Container>
  )
}
