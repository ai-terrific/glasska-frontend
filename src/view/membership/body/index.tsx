import { Stack, Tab as MuiTab, Tabs as MuiTabs, styled, Chip, Grid2, useColorScheme } from '@mui/material'

import Paycard from '@/components/card'
import { membershipPoints } from '@/constants/pay'
import { usePay } from '@/context/payway.context'
import { type MembershipType, type PayRoleType } from '@/types/pay'

const Tab = styled(MuiTab)(({ theme }) => ({
  padding: '10px 16px',
  width: 'fit-content !important',
  minWidth: '0px',
  gap: '8px',
  '&.Mui-selected': {
    backgroundColor: 'white',
    color: theme.palette.primary.main,
    ...theme.applyStyles('dark', {
      backgroundColor: '#28282A',
      color: 'white !important'
    })
  }
}))

const Tabs = styled(MuiTabs)(({ theme }) => ({
  width: 'fit-content',
  borderColor: theme.palette.divider,
  border: '1px solid',
  borderRadius: '12px'
}))

const downRate = 20

const tabList = [
  { title: 'Yearly', value: 'year', chip: true },
  { title: 'Monthly', value: 'month' }
]

export default function MembershipBody() {
  const { payRole, setPayRole, membership, setMembership } = usePay()
  const { mode } = useColorScheme()

  const handleTabChange = (_: React.SyntheticEvent, value: PayRoleType) => {
    setPayRole(value)
  }

  return (
    <Stack gap={4} justifyContent='center' alignItems='center'>
      <Stack padding={0.5}>
        <Tabs
          value={payRole}
          onChange={handleTabChange}
          slotProps={{
            list: {
              style: {
                flexDirection: 'row',
                backgroundColor: mode === 'light' ? '#f1f1f1' : 'transparent',
                padding: '4px'
              }
            }
          }}
        >
          {tabList.map((item, index) => (
            <Tab
              key={`index-${index}`}
              value={item.value}
              label={item.title}
              icon={item.chip ? <Chip size='small' label={`-${downRate}%`} color='secondary' /> : <></>}
              iconPosition='end'
            />
          ))}
        </Tabs>
      </Stack>

      <Grid2 container component='ul' spacing={2}>
        {membershipPoints.map((item, index) => (
          <Grid2 component='li' key={`index-${index}`} size={{ md: 4, xs: 12 }}>
            <Paycard
              buttonTitle={membership === item.header ? 'Your current Plan' : 'Upgrade'}
              disabled={membership === item.header}
              header={item.header}
              detail={item.detail}
              payAmount={
                payRole === 'year'
                  ? item.payAmount
                  : typeof item.payAmount === 'string'
                    ? item.payAmount
                    : ((Number(item.payAmount) / 12) * 100) / (100 - downRate)
              }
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
