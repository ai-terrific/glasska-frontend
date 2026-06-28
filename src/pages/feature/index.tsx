import FeatureBody from '@/view/feature/body'
import FeatureHeader from '@/view/feature/header'
import { Box, Container, styled } from '@mui/material'

const FeatureBox = styled(Box)(({ theme }) => ({
  padding: '100px 200px',
  [theme.breakpoints.down('lg')]: {
    padding: '32px 20px'
  },
}))

export default function Feature() {
  return (
    <Container>
      <FeatureBox>
        <FeatureHeader />
        <FeatureBody />
      </FeatureBox>
    </Container>
  )
}
