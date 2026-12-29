// Published fees, as supplied by Fernanda (December 27, 2026).
// Single source for the Service Fees page: change a price here, nowhere else.

export interface Plan {
  name: string
  monthlyFee: string
  hours: string
  bestFor: string
}

export interface FeeItem {
  name: string
  covers: string
  fee: string
}

export interface FeeGroup {
  title: string
  items: FeeItem[]
}

export interface LabelledText {
  label: string
  text: string
}

export interface PaymentStage {
  label: string
  when: string
  /** Portion of the total, in percent. Sets the width of the bar segment. */
  share: number
}

export interface PaymentSchedule {
  title: string
  stages: PaymentStage[]
}

export const FGC_PLANS: Plan[] = [
  {
    name: 'Starter',
    monthlyFee: '$2,250',
    hours: '5 hours a month',
    bestFor: 'Small companies with a small team and occasional contracts to review.',
  },
  {
    name: 'Core',
    monthlyFee: '$4,000',
    hours: '10 hours a month',
    bestFor: 'Growing companies with a steady flow of contracts and more than one business line.',
  },
  {
    name: 'Premium',
    monthlyFee: '$7,500',
    hours: '20 hours a month',
    bestFor: 'Mid-size companies with more than 20 employees, a high volume of contracts, several types of vendors and usually more than one location.',
  },
  {
    name: 'Embedded',
    monthlyFee: '$10,500',
    hours: '30 hours a month',
    bestFor: 'Mid-size to large companies with several product types, a high volume of contracts and a larger workforce, where legal is part of daily operations.',
  },
]

export const FGC_TERMS: LabelledText[] = [
  {
    label: 'Commitment',
    text: "Six-month minimum, then month to month. After the first six months, either of us can end the plan with 30 days' notice. You may move to a different plan with 15 days' notice.",
  },
  {
    label: 'Extra hours',
    text: 'We will tell you before you reach your monthly hours. Extra hours are charged at $550 per hour + tax.',
  },
  {
    label: 'Not included in the plans',
    text: 'Litigation, buying or selling a business, immigration, tax advice, public securities offerings and intellectual property filings.',
  },
  {
    label: 'Unused hours',
    text: 'Unused hours do not roll over to the next month.',
  },
]

export const CONTRACT_REVIEW: FeeItem = {
  name: 'Contract review',
  covers: 'Review, drafting and redlines for a contract of up to 10 pages. Longer contracts will be quoted.',
  fee: 'From $500',
}

export const BUSINESS_FEE_GROUPS: FeeGroup[] = [
  {
    title: 'Business agreements',
    items: [
      { name: 'Non-disclosure agreement', covers: 'Review, drafting and redlines', fee: '$500 to $1,200' },
      { name: 'Employment agreement', covers: 'Fee depends on complexity', fee: '$500 to $1,200' },
      { name: 'Services agreement', covers: 'Review, drafting and redlines', fee: '$500 to $1,500' },
      { name: 'Shareholder agreement', covers: 'Review, drafting and redlines', fee: '$1,200 to $1,800' },
    ],
  },
  {
    title: 'Incorporation and corporate records',
    items: [
      { name: 'Ontario incorporation', covers: 'Digital minute book, by-laws and resolutions', fee: '$1,300 to $1,600' },
      { name: 'Federal incorporation', covers: 'Digital minute book, by-laws and resolutions', fee: '$1,500 to $1,750' },
      { name: 'Minute book creation', covers: 'New minute book', fee: '$550' },
      { name: 'Minute book update', covers: 'Updating of existing minute book', fee: '$750' },
    ],
  },
  {
    title: 'Commercial leasing',
    items: [
      { name: 'Lease drafting', covers: 'Drafting of the lease using our template', fee: '$1,500 to $2,500' },
      { name: 'Lease review and reporting', covers: "Review and redlines of others' templates", fee: '$750 to $1,500' },
      { name: 'Lease renewal or amendment', covers: 'Drafting or review of the renewal/changes', fee: '$500 to $1,000' },
      { name: 'Sublease or assignment agreement', covers: 'Drafting or review of the sublease or assignment', fee: '$750 to $1,500' },
    ],
  },
  {
    title: 'Buying or selling a business',
    items: [
      { name: 'Standard', covers: 'Share or asset deal, from letter of intent to closing. Includes due diligence, and drafting and review of the purchase agreement.', fee: 'From $15,000' },
      { name: 'Comprehensive', covers: 'Everything in Standard, plus earnouts, rollover equity, several sellers and more complex documents.', fee: 'From $25,000' },
    ],
  },
]

export const HOME_FEES: FeeItem[] = [
  { name: 'Buying a home', covers: 'Includes acting on your purchase and one mortgage.', fee: 'From $1,300' },
  { name: 'Selling a home', covers: 'Includes acting on your sale and the discharge of your first mortgage.', fee: 'From $1,100' },
]

export const HOME_FEES_EXCLUDED =
  "HST, land transfer tax, government document registration fees, Teranet fees, the Law Society levy, the cost of a condo status certificate, letters from creditors' lawyers and title insurance."

export const PAYMENT_SCHEDULES: PaymentSchedule[] = [
  {
    title: 'Fractional General Counsel',
    stages: [{ label: 'Monthly fee', when: "On the 1st of each month, before that month's work starts", share: 100 }],
  },
  {
    title: 'Buying or selling a business',
    stages: [
      { label: '25%', when: 'When you sign the retainer', share: 25 },
      { label: '50%', when: 'During due diligence', share: 50 },
      { label: '25%', when: 'At closing', share: 25 },
    ],
  },
  {
    title: 'Buying or selling a home',
    stages: [{ label: 'At closing', when: 'Paid from the closing funds', share: 100 }],
  },
  {
    title: 'All other services',
    stages: [
      { label: '50% deposit', when: 'When you sign the Legal Services Agreement', share: 50 },
      { label: '50%', when: 'When the work is complete and you receive your document or service', share: 50 },
    ],
  },
]
