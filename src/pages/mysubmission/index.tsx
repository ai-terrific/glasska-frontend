import MySubmissionBody from '@/view/mysubmission/body'
import MySubmissionHeader from '@/view/mysubmission/header'
import { styled, Box, Container, Stack } from '@mui/material'

const MySubmissionBox = styled(Box)({
  padding: '50px 200px'
})

export default function MySubmission() {
  return (
    <Container>
      <MySubmissionBox>
        <Stack gap={2}>
          <MySubmissionHeader />
          <MySubmissionBody />
        </Stack>
      </MySubmissionBox>
    </Container>
  )
}
