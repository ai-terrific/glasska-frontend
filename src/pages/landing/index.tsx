import AuthenticationServices from '@/view/landing/authentication'
import Banner from '@/view/landing/banner'
import Feature from '@/view/landing/feature'
import Innovations from '@/view/landing/innovations'
import News from '@/view/landing/news'
import SpecializeService from '@/view/landing/specialize'
import Tracking from '@/view/landing/tracking'
import Verification from '@/view/landing/verification'

export default function Landing() {
  return (
    <>
      <Banner />
      <Innovations />
      <AuthenticationServices />
      <SpecializeService />
      <Verification />
      <Tracking />
      <Feature />
      <News />
    </>
  )
}
