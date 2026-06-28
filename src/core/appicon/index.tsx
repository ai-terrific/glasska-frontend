import { FC } from 'react'
import { Stack } from '@mui/material'

import Logo from '@/assets/svg/logo.svg'
import Sun from '@/assets/svg/sun.svg'
import Moon from '@/assets/svg/moon.svg'
import Upload from '@/assets/svg/upload.svg'
import Profile from '@/assets/svg/profile.svg'
import Menu from '@/assets/svg/Menu.svg'
import Lock from '@/assets/svg/lock.svg'
import Location from '@/assets/svg/location.svg'
import Card from '@/assets/svg/card.svg'
import Award from '@/assets/svg/award.svg'
import JustifyCenter from '@/assets/svg/justify-center.svg'
import Truck from '@/assets/svg/truck.svg'
import Logout from '@/assets/svg/Logout.svg'
import Close from '@/assets/svg/close.svg'
import Eye from '@/assets/svg/eye.svg'
import Cube from '@/assets/svg/cube.svg'
import Sparkle from '@/assets/svg/sparkle.svg'
import Slogo from '@/assets/svg/s-logo.svg'
import Verified from '@/assets/svg/verified.svg'
import TicketDiscount from '@/assets/svg/ticket-discount.svg'
import Right from '@/assets/svg/right.svg'
import DownCircle from '@/assets/svg/down-circle.svg'
import Tick from '@/assets/svg/tick.svg'
import BlankCard from '@/assets/svg/blank-card.svg'
import Add from '@/assets/svg/add.svg'
import Bug from '@/assets/svg/bug.svg'
import Award01 from '@/assets/svg/award-01.svg'
import Star from '@/assets/svg/star.svg'
import Search from '@/assets/svg/search.svg'
import Down from '@/assets/svg/down.svg'
import Trash from '@/assets/svg/trash.svg'

export const ICON_MAP = {
  logo: Logo,
  sun: Sun,
  moon: Moon,
  upload: Upload,
  profile: Profile,
  menu: Menu,
  lock: Lock,
  card: Card,
  location: Location,
  award: Award,
  'justify-center': JustifyCenter,
  truck: Truck,
  'log-out': Logout,
  close: Close,
  eye: Eye,
  cube: Cube,
  sparkle: Sparkle,
  's-logo': Slogo,
  verified: Verified,
  'ticket-discount': TicketDiscount,
  right: Right,
  'down-circle': DownCircle,
  tick: Tick,
  'blank-card': BlankCard,
  add: Add,
  bug: Bug,
  'award-01': Award01,
  star: Star,
  search: Search,
  down: Down,
  trash: Trash
}

export type IconName = keyof typeof ICON_MAP

interface AppIconProps {
  name: IconName
  width?: string | number
  height?: string | number
  className?: string
  size?: number
  colors?: string
  borderRadius?: string
}

export const AppIcon: FC<AppIconProps> = ({
  name,
  colors,
  size = 20,
  height,
  width,
  borderRadius,
  className = '',
  ...props
}) => {
  const IconComponent = ICON_MAP[name]

  if (!IconComponent) {
    console.error(`Icon "${name}" not found.`)

    return null
  }

  return (
    <Stack
      className={`app-icon ${className}`}
      sx={{
        alignItems: 'center',
        justifyContent: 'center',
        width: 'max-content',

        color: colors,
        '& svg': { width: width || size, height: height || size, borderRadius: borderRadius }
      }}
      {...props}
    >
      <IconComponent />
    </Stack>
  )
}
