import { useMemo } from 'react'
import { useSubmission } from '@/context/submission.context'

import TemplateSubmission from '../template'
import { Button, Grid2, Stack, Typography } from '@mui/material'
import SummaryTip from '../tip'
import CustomizeTableHeader from '@/components/table-header'
import { serviceLevel } from '@/constants'
import ItemRow from './row'
import { Link } from 'react-router-dom'

export default function ServiceLevel() {
  const { gradingDetails, handleNextStep, handlePreviousStep } = useSubmission()

  const renderTable = useMemo(
    () => (
      <Stack gap={1}>
        <CustomizeTableHeader>
          <Grid2 container columns={21} spacing={1}>
            <Grid2 size={1} />
            <Grid2 size={8}>
              <Typography variant='body2' color='textDisabled'>
                Service Level
              </Typography>
            </Grid2>
            <Grid2 size={5}>
              <Typography variant='body2' color='textDisabled' textAlign='center'>
                Min Cards/Sub
              </Typography>
            </Grid2>
            <Grid2 size={5}>
              <Typography variant='body2' color='textDisabled' textAlign='center'>
                Turnaround
              </Typography>
            </Grid2>
            <Grid2 size={2}>
              <Typography variant='body2' color='textDisabled' textAlign='center'>
                Price
              </Typography>
            </Grid2>
          </Grid2>
        </CustomizeTableHeader>

        <Stack component='ul' gap={1}>
          {serviceLevel.map((item, index) => (
            <Stack component='li' gap={1} key={`index-${index}`}>
              <ItemRow
                title={item.title}
                detail={item.detail}
                minCards={item.minCards}
                price={item.price}
                turnAround={item.turnAround}
              />
            </Stack>
          ))}

          <Stack component='li'>
            <Typography variant='body2'>
              Join{' '}
              <Typography variant='overline' color='secondary' component={Link} to='/membership'>
                membership & points program
              </Typography>{' '}
              for more benefits
            </Typography>
          </Stack>
        </Stack>
      </Stack>
    ),
    [gradingDetails.itemType]
  )

  const renderSummary = useMemo(
    () => (
      <Stack gap='12px'>
        <SummaryTip title='Item Type' value={gradingDetails.itemType} />
        <SummaryTip title='Card amount' value={gradingDetails.cardAmount} />
        <SummaryTip title='Total decl.value' value={`$${gradingDetails.declValue.toFixed(2)}`} />
        <SummaryTip title='Grading service level' value={gradingDetails.serviceLevel} />
        <SummaryTip title='Grading fee' value='$65.00' />
      </Stack>
    ),
    []
  )

  return (
    <TemplateSubmission
      header='select service program'
      description='Select the service you want to take'
      summary={renderSummary}
    >
      {renderTable}

      <Stack direction='row' justifyContent='space-between'>
        <Button size='medium' onClick={handlePreviousStep}>
          Back
        </Button>
        <Button color='secondary' size='medium' onClick={handleNextStep}>
          Continue
        </Button>
      </Stack>
    </TemplateSubmission>
  )
}
