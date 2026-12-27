<template src="./FeaturesView.html"></template>

<script setup>
const sections = [
  {
    icon: 'mdi-file-document-edit-outline',
    title: 'Build assessments your way',
    text: 'Create quizzes with single- and multiple-choice questions. Weight each question with custom points, write a description, and group tests into categories like "Frontend", "SQL" or "Soft skills".',
    points: ['Single & multiple choice', 'Custom point weighting', 'Categories & descriptions'],
  },
  {
    icon: 'mdi-account-multiple-plus-outline',
    title: 'Assign to the right people',
    text: 'Assessors assign each test to specific candidates. Candidates log in and see only the assessments meant for them — nothing else.',
    points: ['Targeted assignments', 'Per-candidate visibility', 'No accidental exposure'],
  },
  {
    icon: 'mdi-timer-outline',
    title: 'Timed, fair testing',
    text: 'Set a time limit per assessment. Candidates take it under a live countdown that auto-submits when time runs out, so everyone is evaluated under identical conditions.',
    points: ['Per-test time limits', 'Live countdown timer', 'Automatic submission'],
  },
  {
    icon: 'mdi-scale-balance',
    title: 'Accurate, automatic grading',
    text: 'Scoring happens instantly. A question counts only when answered fully correctly, and you set how many correct answers a candidate needs to pass.',
    points: ['Instant auto-grading', 'Fully-correct marking', 'Configurable pass mark'],
  },
  {
    icon: 'mdi-chart-box-outline',
    title: 'Results & reporting',
    text: 'Review every attempt with score, percentage and pass/fail status. Compare candidates on the same assessment to make confident hiring decisions.',
    points: ['Per-candidate results', 'Score & percentage', 'Pass/fail at a glance'],
  },
  {
    icon: 'mdi-shield-account-outline',
    title: 'Secure & accountable',
    text: 'Role-based access keeps admins, assessors and candidates in separate lanes. A full activity log records who did what and when.',
    points: ['Role-based access', 'Activity logging', 'Account controls'],
  },
]
</script>

<style src="./FeaturesView.css" scoped></style>
