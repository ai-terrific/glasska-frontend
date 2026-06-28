import { CheckboxProps, styled, Checkbox as MuiCheckbox } from '@mui/material'

const CustomCheckbox = styled(MuiCheckbox)<CheckboxProps>(({ theme }) => ({
  transition: '0.3s',
  backgroundColor: '#f1f1f1',
  borderRadius: '1000px',
  width: '20px !important',
  height: '20px !important',
  '&.Mui-checked': {
    backgroundColor: '#E24744 !important',
    border: '1px solid #E24744 !important',
    padding: '2px',
    backgroundClip: 'content-box',
    width: '20px !important',
    height: '20px !important'
  },
  border: '1px solid #C7c7c7',
  ...theme.applyStyles('dark', {
    backgroundColor: '#19191B',
    '&.Mui-checked': {
      backgroundColor: 'transparent',
      border: '1px solid #E24744 !important',
      padding: '2px',
      backgroundClip: 'content-box',
      width: '20px !important',
      height: '20px !important'
    },
    border: '1px solid #262628 !important'
  }),
  '& .MuiSvgIcon-root': {
    display: 'none'
  }
}))

export default function CustomizeCheckbox(props: CheckboxProps) {
  return <CustomCheckbox {...props} />
}
