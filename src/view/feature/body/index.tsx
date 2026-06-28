import { Stack } from '@mui/material'

import { featureList } from '@/constants'
import FeatureBodyRow from './row'

export default function FeatureBody() {
  return (
    <Stack component='ul' gap='100px' paddingTop='80px'>
      {featureList.map((item, index) => (
        <Stack component='li' key={`index-${index}`}>
          <FeatureBodyRow title={item.title} detail={item.detail} img={item.img} index={index} />
        </Stack>
      ))}
    </Stack>
  )
}
