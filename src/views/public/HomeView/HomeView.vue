<template src="./HomeView.html"></template>

<script setup>
const steps = [
  {
    icon: 'mdi-file-document-edit-outline',
    title: '1. Build your assessment',
    text: 'Create quizzes with single- and multiple-choice questions, assign points, and set a time limit per test.',
  },
  {
    icon: 'mdi-account-multiple-plus-outline',
    title: '2. Assign to candidates',
    text: 'Invite candidates and assign the relevant assessments. Each person only sees the tests meant for them.',
  },
  {
    icon: 'mdi-timer-outline',
    title: '3. They take it, timed',
    text: 'Candidates answer under a live countdown. Tests auto-submit when time runs out — fair and consistent for everyone.',
  },
  {
    icon: 'mdi-chart-box-outline',
    title: '4. Review results',
    text: 'Scoring is automatic. Compare candidates by correct answers and pass/fail at a glance.',
  },
]

const features = [
  { icon: 'mdi-clipboard-list-outline', title: 'Flexible question types', text: 'Single and multiple choice with custom point weighting per question.' },
  { icon: 'mdi-timer-sand', title: 'Timed tests', text: 'A professional countdown keeps every candidate on equal footing.' },
  { icon: 'mdi-scale-balance', title: 'Fair auto-grading', text: 'Instant, consistent scoring — every candidate graded the same way.' },
  { icon: 'mdi-shield-account-outline', title: 'Role-based access', text: 'Separate views for admins, testers and candidates — no data leaks.' },
  { icon: 'mdi-folder-multiple-outline', title: 'Organized by category', text: 'Group assessments by skill or department to stay in control.' },
  { icon: 'mdi-history', title: 'Activity tracking', text: 'Every action is logged so you always know what happened and when.' },
]

const audience = [
  {
    icon: 'mdi-domain',
    title: 'For hiring teams',
    points: ['Screen candidates objectively', 'Standardize your interview process', 'Decide based on data, not gut feel'],
  },
  {
    icon: 'mdi-account-tie-outline',
    title: 'For assessors',
    points: ['Build a reusable question bank', 'Assign tests in a couple of clicks', 'Get graded results automatically'],
  },
]
</script>

<style src="./HomeView.css" scoped></style>
