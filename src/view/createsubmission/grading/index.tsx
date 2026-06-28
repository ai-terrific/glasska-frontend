import { useMemo } from 'react'
import { gradingTypeList } from '@/constants'
import SelectPanel from '@/components/select/panel'
import { useSubmission } from '@/context/submission.context'

import TemplateSubmission from '../template'
import { GradingItemType } from '@/types/submission'
import { Button, Stack } from '@mui/material'
import SummaryTip from '../tip'

export default function Grading() {
  const { gradingDetails, setGradingDetails, handleNextStep } = useSubmission()

  const renderBody = useMemo(
    () => (
      <Stack gap={1}>
        {gradingTypeList.map((item, index) => (
          <SelectPanel
            detail={item.detail}
            header={item.title}
            icon={item.icon}
            key={`index-${index}`}
            selected={item.title === gradingDetails.itemType}
            onSelect={() => {
              console.log(123)
              setGradingDetails({ ...gradingDetails, itemType: item.title as GradingItemType })
            }}
          />
        ))}
      </Stack>
    ),
    [gradingDetails.itemType]
  )

  const renderSummary = useMemo(
    () => <SummaryTip title='item type' value={gradingDetails.itemType} />,
    [gradingDetails.itemType]
  )

  return (
    <TemplateSubmission
      header='select item type'
      description='Select the item type that you are submitting to order'
      summary={renderSummary}
    >
      {renderBody}
      <Stack alignItems='flex-end'>
        <Button color='secondary' size='medium' onClick={handleNextStep}>
          Continue
        </Button>
      </Stack>
    </TemplateSubmission>
  )
}
