export const membershipPoints = [
  {
    header: 'bronze',
    payAmount: 'free',
    detail: 'Perfect for beginners and casual collectors.',
    buttonTitle: 'Your current plan',
    feature: [
      <span>
        Get <strong>1</strong> point for every $10 spent on grading*
      </span>,
      <span>
        Get <strong>5%</strong> Discounts on bulk submissions (over 50 cards)
      </span>,
      'Free submission tracking.'
    ]
  },
  {
    header: 'silver',
    chip: 'Popular',
    payAmount: 99,
    detail: 'Ideal for dedicated collectors looking for extra value.',
    buttonTitle: 'Your current plan',
    feature: [
      <span>
        Get <strong>1</strong> point for every $10 spent on grading*
      </span>,
      <span>
        Get <strong>5%</strong> Discounts on bulk submissions (over 50 cards)
      </span>,
      'Free submission tracking.',
      'Free Express grading upgrade (once a year)',
      'Priority customer service',
      'Early access to new grading technology or features'
    ]
  },
  {
    header: 'gold',
    payAmount: 199,
    detail: 'Designed for serious collectors and professionals.',
    buttonTitle: 'Your current plan',
    feature: [
      <span>
        Get <strong>1</strong> point for every $10 spent on grading*
      </span>,
      <span>
        Get <strong>5%</strong> Discounts on bulk submissions (over 50 cards)
      </span>,
      'Free submission tracking.',
      <span>
        Free <strong>2</strong> Express grading upgrade (once a year)
      </span>,
      'Priority access to new grading technologies and beta testing',
      'Free digital population report for any submitted sets'
    ]
  }
]

export const membershipFooter = [
  '100 points = 1 free standard submission.',
  '200 points = 1 free Express submission.',
  '50 points = Upgrade from Standard to Express.'
]

export const gradingService = [
  {
    header: 'economy',
    payAmount: 5,
    detail: 'Ideal for  Casual collectors or large sets who prefer low-cost grading options.',
    buttonTitle: 'Your current plan',
    feature: [
      <span>
        Minimum <strong>25</strong> cards per submission
      </span>,
      <span>
        <strong>30</strong> Business Day Turnaround
      </span>
    ]
  },
  {
    header: 'standard',
    chip: 'Popular',
    payAmount: 10,
    detail: 'Ideal for Bulk submitters and collectors who want reliable grading at an affordable price.',
    buttonTitle: 'Your current plan',
    feature: [
      <span>
        Minimum <strong>25</strong> cards per submission
      </span>,
      <span>
        <strong>5-10</strong> Business Day Turnaround
      </span>
    ]
  },
  {
    header: 'express',
    payAmount: 199,
    detail: 'Ideal for High-value cards, time-sensitive grading, or those who want quick results.',
    buttonTitle: 'Your current plan',
    feature: [
      'No minimum cards',
      <span>
        <strong>1</strong> Business Day Turnaround
      </span>
    ]
  }
]
