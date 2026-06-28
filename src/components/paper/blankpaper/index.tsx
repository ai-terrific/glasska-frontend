import React from 'react'
import { Paper as MuiPaper, Stack, styled, Typography } from '@mui/material'

import { AppIcon, IconName } from '@/core/appicon'

const Paper = styled(MuiPaper)({
  borderRadius: '16px',
  alignItems: 'center',
  display: 'flex',
  justifyContent: 'center',
  backgroundColor: 'transparent',
  boxShadow: 'none'
})

interface BlankPaperProps {
  children?: React.ReactNode
  dataLength: number
  blankTitle: string
  blankIcon: IconName
  sx?: object
}

export default function BlankPaper(props: BlankPaperProps) {
  const { children, dataLength, blankIcon, blankTitle, sx, ...others } = props

  return (
    <>
      {dataLength > 0 && (
        <Paper sx={{ alignItems: 'flex-start', ...sx }} {...others}>
          {children}
        </Paper>
      )}
      {dataLength == 0 && (
        <Paper {...others} sx={sx}>
          <Stack gap={3}>
            <Stack justifyContent='center' alignItems='center'>
              <AppIcon name={blankIcon} width={110} height={80} />
            </Stack>
            <Stack gap='8px'>
              <Typography
                variant='subtitle2'
                lineHeight='28px'
                textAlign='center'
                justifyContent='center'
                color='textDisabled'
                fontWeight={500}
              >
                {blankTitle}
              </Typography>
            </Stack>
          </Stack>
        </Paper>
      )}
    </>
  )
}
