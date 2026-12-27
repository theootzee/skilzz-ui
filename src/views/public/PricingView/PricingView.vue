<template src="./PricingView.html"></template>

<script setup>
const plans = [
  {
    name: 'Starter',
    price: 'Free',
    period: '',
    tagline: 'For small teams getting started.',
    featured: false,
    cta: 'Sign In',
    to: '/login',
    features: [
      'Up to 3 assessments',
      'Up to 25 candidates / month',
      'Single & multiple choice',
      'Automatic grading',
      'Basic results view',
    ],
  },
  {
    name: 'Pro',
    price: '€49',
    period: '/ month',
    tagline: 'For growing hiring teams.',
    featured: true,
    cta: 'Try Live Demo',
    to: '/demo',
    features: [
      'Unlimited assessments',
      'Up to 500 candidates / month',
      'Timed tests & question banks',
      'Categories & question bank',
      'Detailed results & reporting',
      'Activity logging',
    ],
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    tagline: 'For organizations with scale & compliance needs.',
    featured: false,
    cta: 'Try Live Demo',
    to: '/demo',
    features: [
      'Everything in Pro',
      'Unlimited candidates',
      'Dedicated support',
      'Custom roles & permissions',
      'Onboarding & training',
      'SLA & priority response',
    ],
  },
]

const faqs = [
  { q: 'Can candidates sign up themselves?', a: 'No. Accounts are created by your administrators, so you stay in control of who has access.' },
  { q: 'How is scoring calculated?', a: 'Scoring is automatic. A question counts as correct only when fully answered correctly, and the candidate passes once they reach the number of correct answers you set.' },
  { q: 'Is there a time limit on tests?', a: 'Yes — assessors set a time limit per assessment. A live countdown shows the candidate the remaining time and the test auto-submits at zero.' },
  { q: 'Can I try before committing?', a: 'Yes — start a free 3-day live demo with one click. You get a full HR workspace pre-loaded with sample assessments, no credit card required.' },
]
</script>
