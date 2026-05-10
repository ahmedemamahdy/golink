// Mock invoices belonging to currentCreator (sara_kw)
export const invoices = [
  {
    id: 'KW-SARA-2026-047',
    client: 'Al-Shaya Group',
    clientEmail: 'finance@alshaya.com',
    clientAddress: 'Al-Shaheed Tower, Sharq, Kuwait City',
    clientVat: '300012345600003',
    issueDate: '2026-04-22',
    dueDate: '2026-05-22',
    status: 'paid',
    paidDate: '2026-05-09',
    items: [
      { description: 'Instagram Reel — Summer Collection', qty: 2, unitPrice: 150, vatRate: 0 },
      { description: 'Story Package (3 stories)', qty: 1, unitPrice: 75, vatRate: 0 }
    ],
    notes: 'Payment due within 30 days. Thank you for your business.',
    paymentMethod: 'Bank Transfer',
    paymentPlan: 'full',
    currency: 'KD'
  },
  {
    id: 'KW-SARA-2026-046',
    client: 'MediaHub Kuwait',
    clientEmail: 'accounts@mediahub.kw',
    clientAddress: 'Salmiya Plaza, Kuwait',
    clientVat: '',
    issueDate: '2026-05-01',
    dueDate: '2026-05-31',
    status: 'issued',
    items: [
      { description: 'Full Campaign — Ramadan Series', qty: 1, unitPrice: 350, vatRate: 0 }
    ],
    notes: 'Includes 1 reel and 5 stories.',
    paymentMethod: 'Bank Transfer',
    paymentPlan: 'full',
    currency: 'KD'
  },
  {
    id: 'KSA-SARA-2026-045',
    client: 'Noon.com',
    clientEmail: 'creators@noon.com',
    clientAddress: 'King Fahd Road, Riyadh, KSA',
    clientVat: '300055678900003',
    issueDate: '2026-04-10',
    dueDate: '2026-05-10',
    status: 'overdue',
    items: [
      { description: 'TikTok Sponsored Video', qty: 2, unitPrice: 100, vatRate: 15 }
    ],
    notes: 'VAT applied per KSA regulations.',
    paymentMethod: 'Bank Transfer',
    paymentPlan: 'full',
    currency: 'KD'
  },
  {
    id: 'KW-SARA-2026-044',
    client: 'Bayt Lothan',
    clientEmail: 'marketing@baytlothan.com',
    clientAddress: 'Salmiya, Kuwait',
    clientVat: '',
    issueDate: '2026-03-28',
    dueDate: '2026-04-28',
    status: 'paid',
    paidDate: '2026-04-15',
    items: [
      { description: 'Event Coverage — Spring Bazaar', qty: 1, unitPrice: 220, vatRate: 0 }
    ],
    notes: '',
    paymentMethod: 'Bank Transfer',
    paymentPlan: 'full',
    currency: 'KD'
  },
  {
    id: 'KW-SARA-2026-043',
    client: 'Zain Kuwait',
    clientEmail: 'sponsorships@zain.com',
    clientAddress: 'Al-Hamra Tower, Sharq, Kuwait',
    clientVat: '',
    issueDate: '2026-03-15',
    dueDate: '2026-04-15',
    status: 'paid',
    paidDate: '2026-04-02',
    items: [
      { description: 'Instagram Reel — 5G Launch', qty: 1, unitPrice: 280, vatRate: 0 },
      { description: 'Story Set (3 stories)', qty: 1, unitPrice: 75, vatRate: 0 }
    ],
    notes: '',
    paymentMethod: 'Bank Transfer',
    paymentPlan: 'full',
    currency: 'KD'
  },
  {
    id: 'KW-SARA-2026-042',
    client: 'Olivery',
    clientEmail: 'partners@olivery.com',
    clientAddress: 'Salmiya, Kuwait',
    clientVat: '',
    issueDate: '2026-02-20',
    dueDate: '2026-03-20',
    status: 'paid',
    paidDate: '2026-03-12',
    items: [
      { description: 'TikTok Promotional Video', qty: 3, unitPrice: 100, vatRate: 0 }
    ],
    notes: '',
    paymentMethod: 'Bank Transfer',
    paymentPlan: 'full',
    currency: 'KD'
  },
  {
    id: 'KW-SARA-2026-041',
    client: 'H&M Kuwait',
    clientEmail: 'pr@hm.com',
    clientAddress: '360 Mall, South Surra, Kuwait',
    clientVat: '',
    issueDate: '2026-05-08',
    dueDate: '2026-06-07',
    status: 'draft',
    items: [
      { description: 'Story Package — Summer Drop', qty: 1, unitPrice: 75, vatRate: 0 }
    ],
    notes: 'Pending final approval before issuing.',
    paymentMethod: 'Bank Transfer',
    paymentPlan: 'full',
    currency: 'KD'
  },
  {
    id: 'KW-SARA-2026-040',
    client: 'Talabat',
    clientEmail: 'marketing@talabat.com',
    clientAddress: 'Sharq, Kuwait',
    clientVat: '',
    issueDate: '2026-04-30',
    dueDate: '2026-05-30',
    status: 'issued',
    items: [
      { description: 'Reel + Story Package', qty: 1, unitPrice: 250, vatRate: 0 }
    ],
    notes: '',
    paymentMethod: 'Bank Transfer',
    paymentPlan: 'full',
    currency: 'KD'
  },
  {
    id: 'KW-SARA-2026-039',
    client: 'Al-Tijaria',
    clientEmail: 'comms@altijaria.com',
    clientAddress: 'Kuwait City',
    clientVat: '',
    issueDate: '2026-01-18',
    dueDate: '2026-02-17',
    status: 'paid',
    paidDate: '2026-02-10',
    items: [
      { description: 'Brand Ambassador Quarter', qty: 1, unitPrice: 600, vatRate: 0 }
    ],
    notes: '',
    paymentMethod: 'Bank Transfer',
    paymentPlan: 'installments',
    currency: 'KD'
  },
  {
    id: 'KW-SARA-2026-038',
    client: 'Al-Sayer Group',
    clientEmail: 'pr@sayer.com',
    clientAddress: 'Shuwaikh, Kuwait',
    clientVat: '',
    issueDate: '2025-12-22',
    dueDate: '2026-01-21',
    status: 'paid',
    paidDate: '2026-01-08',
    items: [
      { description: 'New Year Campaign', qty: 1, unitPrice: 480, vatRate: 0 }
    ],
    notes: '',
    paymentMethod: 'Bank Transfer',
    paymentPlan: 'full',
    currency: 'KD'
  }
]

export const calcInvoiceTotals = (items = []) => {
  const subtotal = items.reduce((s, it) => s + (Number(it.qty) || 0) * (Number(it.unitPrice) || 0), 0)
  const vat = items.reduce(
    (s, it) =>
      s + (((Number(it.qty) || 0) * (Number(it.unitPrice) || 0)) * (Number(it.vatRate) || 0)) / 100,
    0
  )
  return { subtotal, vat, total: subtotal + vat }
}

export const getInvoice = (id) => invoices.find((i) => i.id === id)
