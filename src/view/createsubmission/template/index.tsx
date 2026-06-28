import { useDeviceType } from '@/hooks/useDeviceType'
import { Paper, Stack, Typography } from '@mui/material'
import React from 'react'

export default function TemplateSubmission({
  header,
  description,
  children,
  summary
}: {
  header: string
  description: string | React.ReactNode
  children: React.ReactNode
  summary: React.ReactNode
}) {
  const { isDesktop } = useDeviceType()

  return (
    <Stack direction={isDesktop ? 'row' : 'column'} justifyContent='space-between' gap='30px'>
      <Stack gap={4} width='100%'>
        <Typography variant='h3' letterSpacing='2px'>
          Create Submission
        </Typography>
        <Stack gap={3}>
          <Stack gap={0.5}>
            <Typography variant='h6' textTransform='capitalize' letterSpacing='1px'>
              {header}
            </Typography>
            <Typography variant='body1'>{description}</Typography>
          </Stack>

          {children}
        </Stack>
      </Stack>

      <Paper
        elevation={0}
        sx={theme => ({
          padding: 2,
          minWidth: '400px',
          boxShadow: 'none',
          height: 'fit-content',
          ...theme.applyStyles('dark', {
            backgroundColor: '#1d1d1f'
          })
        })}
      >
        <Stack gap={2}>
          <Typography variant='h6'>Summary</Typography>
          {summary}
        </Stack>
      </Paper>
    </Stack>
  )
}
