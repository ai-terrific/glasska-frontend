import { Box, Container, Stack, styled } from '@mui/material'

import MembershipBody from '@/view/membership/body'
import MembershipFooter from '@/view/membership/footer'
import MembershipHeader from '@/view/membership/header'

const MembershipBox = styled(Box)(({ theme }) => ({
  padding: '50px 200px',
  [theme.breakpoints.down('lg')]: {
    padding: '24px 20px'
  }
}))

export default function MemberShip() {
  return (
    <Container>
      <MembershipBox>
        <Stack gap={4}>
          <MembershipHeader />
          <MembershipBody />
          <MembershipFooter />
        </Stack>
      </MembershipBox>
    </Container>
  )
}
