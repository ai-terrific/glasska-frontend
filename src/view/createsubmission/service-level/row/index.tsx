import { Grid2, Typography } from '@mui/material'

import SelectPanelTemplate from '@/components/select/template'
import { useSubmission } from '@/context/submission.context'
import { GradingType } from '@/types'

export default function ItemRow({
  title,
  detail,
  minCards,
  turnAround,
  price
}: {
  title: string
  detail: string
  minCards: string
  turnAround: string
  price: number
}) {
  const { gradingDetails, setGradingDetails } = useSubmission()

  return (
    <SelectPanelTemplate
      position='start'
      selected={gradingDetails.serviceLevel === title}
      onSelect={() => {
        setGradingDetails({ ...gradingDetails, serviceLevel: title as GradingType })
      }}
    >
      <Grid2 container columns={21} spacing={1}>
        <Grid2 size={9}>
          <Typography variant='body1' textTransform='capitalize'>
            {title}
          </Typography>
          <Typography variant='body2' color='textDisabled'>
            {detail}
          </Typography>
        </Grid2>
        <Grid2 size={5}>
          <Typography variant='body1' textAlign='center'>
            {minCards}
          </Typography>
        </Grid2>
        <Grid2 size={5}>
          <Typography variant='body1' textAlign='center'>
            {turnAround}
          </Typography>
        </Grid2>
        <Grid2 size={2}>
          <Typography variant='body1' textAlign='center'>
            ${price}
          </Typography>
        </Grid2>
      </Grid2>
    </SelectPanelTemplate>
  )
}
