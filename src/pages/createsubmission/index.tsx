import { Box } from '@mui/material'
import { Container } from '@mui/material'

import { useSubmission } from '@/context/submission.context'
import Grading from '@/view/createsubmission/grading'
import Submissionheader from '@/view/createsubmission/header'
import AddItem from '@/view/createsubmission/additem'
import { useDeviceType } from '@/hooks/useDeviceType'
import ServiceLevel from '@/view/createsubmission/service-level'

const component = [<Grading />, <AddItem />, <ServiceLevel />]

export default function CreateSubmission() {
  const { step } = useSubmission()
  const { isDesktop } = useDeviceType()

  return (
    <>
      <Submissionheader />
      <Container>
        <Box padding={isDesktop ? '24px 200px' : '24px 20px'}>{component[step]}</Box>
      </Container>
    </>
  )
}
