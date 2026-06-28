import { Paper as MuiPaper, styled } from '@mui/material'

const Paper = styled(MuiPaper)(({ theme }) => ({
  padding: '4px 12px',
  backgroundColor: '#f3f3f3',
  borderColor: '#ececec',
  boxShadow: 'none',
  ...theme.applyStyles('dark', {
    backgroundColor: '#1d1d1f',
    borderColor: '#262628'
  })
}))

export default function CustomizeTableHeader({ children }: { children?: React.ReactNode }) {
  return <Paper>{children}</Paper>
}
