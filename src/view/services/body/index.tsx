import { Grid2, Stack } from '@mui/material'

import Paycard from '@/components/card'
import { gradingService } from '@/constants/pay'
import { usePay } from '@/context/payway.context'
import { type MembershipType } from '@/types/pay'
import { useDeviceType } from '@/hooks/useDeviceType'

export default function ServicesBody() {
  const { payRole, setMembership } = usePay()

  const { isMobile } = useDeviceType()

  return (
    <Stack gap={4} justifyContent='center' alignItems='center'>
      <Grid2 component='ul' direction={isMobile ? 'column' : 'row'} gap={2} container spacing={2}>
        {gradingService.map((item, index) => (
          <Grid2 component='li' key={`index-${index}`} size={{ md: 4, xs: 12 }}>
            <Paycard
              rangeLabel={false}
              buttonTitle='Submit now'
              header={item.header}
              detail={item.detail}
              payAmount={item.payAmount}
              feature={item.feature}
              range={payRole}
              chip={item.chip}
              onButtonClick={() => {
                setMembership(item.header as MembershipType)
              }}
            />
          </Grid2>
        ))}
      </Grid2>
    </Stack>
  )
}
