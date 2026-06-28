import Authentication01 from '@/assets/img/authentication/authentication01.webp'
import Authentication02 from '@/assets/img/authentication/authentication02.webp'
import Authentication03 from '@/assets/img/authentication/authentication03.webp'

import Specialize01 from '@/assets/img/specialize/specialize01.webp'
import Specialize02 from '@/assets/img/specialize/specialize02.webp'

import News01 from '@/assets/img/news/news01.webp'
import News02 from '@/assets/img/news/news02.webp'
import News03 from '@/assets/img/news/news03.webp'
import News04 from '@/assets/img/news/news04.webp'

import Banner01 from '@/assets/img/banner/banner01.webp'
import Banner02 from '@/assets/img/banner/banner02.webp'
import Banner03 from '@/assets/img/banner/banner03.webp'

import Tracking01 from '@/assets/img/tracking/tracking01.webp'
import Tracking02 from '@/assets/img/tracking/tracking02.webp'
import Tracking03 from '@/assets/img/tracking/tracking03.webp'

import Feature01 from '@/assets/img/feature/feature01.webp'
import Feature02 from '@/assets/img/feature/feature02.webp'
import Feature03 from '@/assets/img/feature/feature03.webp'
import Feature04 from '@/assets/img/feature/feature04.webp'
import Feature05 from '@/assets/img/feature/feature05.webp'

export const innovations = [
  {
    title: 'AI-Powered Precision Grading',
    description: `We utilizes machine learning to scan and analyze each card, ensuring hyper-accurate centering, corner, surface, and edge grading with minimal human error. This enhances transparency and precision in grades, with a detailed report available for collectors to review.`,
    icon: 'sparkle'
  },
  {
    title: 'Digital 3D Imaging',
    description: `Provides a 3D digital image of each graded item, allowing collectors to view their cards and comics from all angles online, enhancing online sales and showcasing.`,
    icon: 'eye'
  },
  {
    title: 'Advanced UV and Surface Scanning',
    description: `Specialized UV light and surface-scanning technology detect microscopic imperfections, helping to catch issues missed by traditional grading techniques.`,
    icon: 'sun'
  },
  {
    title: 'Blockchain-Based Certificate of Authenticity',
    description: `Each card comes with a tamper-proof, digital certificate stored on the blockchain, ensuring the authenticity and grading history of the card is secure and verifiable.`,
    icon: 'cube'
  }
]

export const authentication = [
  {
    title: 'Submit Trading Cards',
    img: Authentication01,
    btnTitle: 'start now'
  },
  {
    title: 'Submit Autographs',
    img: Authentication02,
    btnTitle: 'start now'
  },
  {
    title: 'Join Collectors Club',
    img: Authentication03,
    btnTitle: 'unlock exclusives'
  }
]

export const specialize = [
  {
    title: 'Sports Cards and Pokémon / TCG Grading',
    description:
      'Expert graders familiar with the nuances and specifics of each category, ensuring your prized collectibles are graded with an understanding of their unique features',
    img: Specialize01,
    bgColor: 'linear-gradient(234deg, #3CAADD 0%, #8CD6F9 50%, #3CAADD 100%)'
  },
  {
    title: 'Comic Books and Magazines Grading',
    description:
      'Specialized grading tailored to the comic book and magazine market, taking into account factors such as page quality, spine condition, and color vibrancy',
    img: Specialize02,
    bgColor: 'linear-gradient(126deg, #704E5D 0%, #A78594 50%, #704E5D 100%)'
  }
]

export const feature = [
  {
    header: 'Bulk Submission Discounts',
    description: 'Get increasing discounts for large bulk submissions. 5% off for 50+ cards and 10% off for 100+ cards',
    icon: 'ticket-discount'
  },
  {
    header: 'Detailed Grading Reports',
    description:
      'Every card submission includes a digital report with detailed description on why the item received its grade',
    icon: 'justify-center'
  },
  {
    header: 'Secure Packaging and Insurance',
    description: 'Get increasing discounts for large bulk submissions. 5% off for 50+ cards and 10% off for 100+ cards',
    icon: 'lock'
  }
]

export const news = [
  { title: 'Grader Notes for Greater Clarity', img: News01, date: new Date(2024, 1, 25) },
  { title: 'Grader Notes for Greater Clarity', img: News02, date: new Date(2024, 1, 25) },
  {
    title: 'Collectors and eBay Transactions Close, Summer Launch Expected for Integrated, End-to-End Hobby Experience',
    img: News03,
    date: new Date(2024, 5, 16)
  },
  { title: 'Introducing Prepaid Shipping for Online Submissions', img: News04, date: new Date(2024, 5, 20) }
]

export const banner = [
  {
    header: 'Donruss 90 - Juan Gongaley of Rangers',
    description: 'Batter up-submit Baseball Cards 2020-Present at just $16.99/card.',
    img: Banner01
  },
  {
    header: 'Topps 89 - Mark McGwire of A’s',
    description: 'Exclusive Baseball Cards. Collector’s Edition from $19.99/card.',
    img: Banner02
  },
  {
    header: 'Upper Deck 91 - Ken Griffey Jr.',
    description: 'Limited Edition. Baseball Cards for Hall of Famers starting at $24.99/card.',
    img: Banner03
  }
]

export const tracking = [
  {
    description: '2003 Pokemon Skyridge Charized - Holo #146',
    detail: 'The numbers behind the grade.',
    header: 'PSA Price Guide',
    img: Tracking01,
    children: [
      {
        title: '$4,000',
        color: '',
        direction: 'row',
        header: 'PSA 8'
      },
      {
        title: '$5,500',
        header: 'PSA 9',
        direction: 'row',
        color: ''
      },
      {
        title: '$18,000+',
        header: 'PSA 10',
        direction: 'row',
        color: 'success'
      }
    ]
  },
  {
    description: '2003 Pokemon Skyridge Charized - Holo #146',
    detail: 'The numbers behind the grade.',
    header: 'PSA Price Guide',
    img: Tracking02,
    children: [
      {
        title: '12,245',
        color: '',
        direction: 'row',
        header: 'Sales'
      },
      {
        title: '$2,393',
        color: '',
        header: 'Last Sold',
        direction: 'row'
      }
    ]
  },
  {
    description: '2003 Pokemon Skyridge Charized - Holo #146',
    detail: 'The numbers behind the grade.',
    header: 'PSA Price Guide',
    img: Tracking03,
    children: [
      {
        title: '$18,000.00',
        color: '',
        header: 'Jan 19,2024',
        direction: 'column'
      }
    ]
  }
]

export const featureList = [
  {
    title: 'Affordability',
    detail:
      'A range of pricing options caters to casual collectors, bulk submitters, and high-end collectors, making grading accessible for all',
    img: Feature01
  },
  {
    title: 'Speed and Convenience',
    detail: 'With express and standard turnaround options, collectors can choose based on their needs',
    img: Feature02
  },
  {
    title: 'Innovative Technology',
    detail:
      'AI grading, UV scanning, blockchain certificates, and 3D imaging differentiate your service from competitors',
    img: Feature03
  },
  {
    title: 'Loyalty Rewards',
    detail: 'The membership and points system encourages return submissions and long-term customer loyalty',
    img: Feature04
  },
  {
    title: 'Specialization',
    detail:
      'By focusing on sports cards, Pokémon/TCG, and comics, you establish expertise in these areas and build trust with collectors',
    img: Feature05
  }
]
