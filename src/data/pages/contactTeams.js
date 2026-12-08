import { iconPaths } from '../iconPaths'

export const salesEnquiry = {
  label: 'Sales Enquiries',
  email: 'sales@palni.com',
  icon: iconPaths.growth,
}

export const contactTeam = {
  heading: 'Talk to the Right Team',
  description: 'For direct assistance, call Palni or email the team that can help.',
  phone: { href: 'tel:+12145010690', label: '214 501 0690' },
  teams: [
    { label: 'General Enquiries', email: 'info@palni.com', icon: 'M3 5h18v14H3z M3.5 6l8.5 7 8.5-7' },
    salesEnquiry,
    { label: 'Job Enquiries', email: 'jobs@palni.com', icon: iconPaths.briefcase },
    { label: 'Training Enquiries', email: 'skilling@palni.com', icon: 'M2 9l10-5 10 5-10 5z M6 11v5c3 2 9 2 12 0v-5 M22 9v6' },
  ],
}
