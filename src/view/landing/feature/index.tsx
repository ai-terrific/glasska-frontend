import { feature } from '@/constants/landing'
import { Box, Container, Stack, styled } from '@mui/material'
import FeatureCard from './card'
import { useDeviceType } from '@/hooks/useDeviceType'

const FeatureBox = styled(Box)(({ theme }) => ({
  padding: '140px 200px',
  [theme.breakpoints.down('lg')]: {
    padding: '70px 20px'
  }
}))

export default function Feature() {
  const { isMobile } = useDeviceType()

  return (
    <Container>
      <FeatureBox>
        <Stack component='ul' direction={isMobile ? 'column' : 'row'} gap={isMobile ? '120px' : 2}>
          {feature.map((item, index) => (
            <Stack component='li' key={`index-${index}`}>
              <FeatureCard
                header={item.header}
                description={item.description}
                icon={item.icon}
                key={`index-${index}`}
              />
            </Stack>
          ))}
        </Stack>
      </FeatureBox>
    </Container>
  )
}
