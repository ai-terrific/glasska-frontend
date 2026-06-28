import { useMemo } from 'react'
import { useSubmission } from '@/context/submission.context'

import TemplateSubmission from '../template'
import { Button, Grid2, InputBase, Stack, Typography } from '@mui/material'
import SummaryTip from '../tip'
import { Link } from 'react-router-dom'
import { AppIcon } from '@/core/appicon'
import CustomizeTableHeader from '@/components/table-header'
import { addedItem } from '@/constants'
import ItemRow from './row'

export default function AddItem() {
  const { gradingDetails, handleNextStep, handlePreviousStep } = useSubmission()

  const renderTable = useMemo(
    () => (
      <Stack gap={1}>
        <CustomizeTableHeader>
          <Grid2 container>
            <Grid2 size={6}>
              <Typography variant='body2' color='textDisabled'>
                Items
              </Typography>
            </Grid2>
            <Grid2 size={3}>
              <Typography variant='body2' color='textDisabled'>
                Card Service
              </Typography>
            </Grid2>
            <Grid2 size={3}>
              <Typography variant='body2' color='textDisabled'>
                Decl.Value
              </Typography>
            </Grid2>
          </Grid2>
        </CustomizeTableHeader>

        <Stack component='ul' gap={1}>
          {addedItem.map((item, index) => (
            <Stack component='li' gap={1}>
              <ItemRow img={item.img} title={item.title} key={`index-${index}`} />
            </Stack>
          ))}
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
      </Stack>
    ),
    []
  )

  return (
    <TemplateSubmission
      header='add you items'
      description='Add items you want to submit to GSA for grading'
      summary={renderSummary}
    >
      <Stack gap={1}>
        <InputBase placeholder='Search for cards' size='medium' startAdornment={<AppIcon name='search' size={20} />} />
        <Typography variant='body2' color='textDisabled'>
          Start with the player name and card number. Then add any inserts and/or parallels, if applicable. It doesn't
          matter if your card doesn't show up in the search results. Simply enter the year, manufacturer, card number,
          player name, insert and/or parallel to your ability. Then select the "Click Here To Add Your Card" link below.
          Please note, during processing, SGC will correct any inaccuracies so that all cards are labeled correctly.
        </Typography>
        <Typography variant='overline' color='secondary' component={Link} to='/' textTransform='capitalize'>
          Show Pricing Table
        </Typography>
      </Stack>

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
