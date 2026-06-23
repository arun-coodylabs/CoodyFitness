# CoodyFitness — Implementation Tasks

## Phase 1: UI & Layout ✅

- [x] Initialize Vite + React + TypeScript project
- [x] Configure Tailwind CSS v4
- [x] Create Hero section with gradient background
- [x] Build sticky navigation bar
- [x] Create responsive footer
- [x] Set up folder structure (components, prompts, types, utils)

## Phase 2: Form & Validation ✅

- [x] Create FitnessFormData TypeScript interface
- [x] Build collapsible form sections (Goals, Body, Training, Nutrition, Health, Lifestyle)
- [x] Goal selection with visual cards
- [x] Gender selector buttons
- [x] Numeric inputs for body metrics (age, height, weight, etc.)
- [x] Select dropdowns for activity level, experience, workout days
- [x] Toggle buttons for workout location, diet type, budget
- [x] Textarea inputs for food preferences, medical conditions, injuries
- [x] Sleep hours range slider
- [x] State/city location fields
- [x] Client-side required field validation
- [x] Inline error messages
- [x] Auto-expand all sections on validation failure

## Phase 3: Mock Response ✅

- [x] Build BMI, BMR, TDEE calculation utilities
- [x] Generate dynamic body analysis table
- [x] Generate calorie and macro targets
- [x] Build 7-day Kerala meal plan (Veg / Eggetarian / Non-Veg variants)
- [x] Generate weekly grocery list with INR costs
- [x] Build workout split based on days/week and location
- [x] Generate exercise details tables per muscle group
- [x] Cardio plan section
- [x] Recovery plan section
- [x] Supplements table
- [x] Monthly progress expectations
- [x] Common mistakes section
- [x] Final recommendations
- [x] Medical disclaimer
- [x] Animated loading state with step rotation
- [x] ResultCard with react-markdown rendering
- [x] Print/PDF button
- [x] New plan / reset flow

## Phase 4: AI API Integration 🔲

- [ ] Add `.env` support for API keys
- [ ] Create `src/services/aiService.ts`
- [ ] Implement Claude API call with streaming
- [ ] Add fallback to mock on API error
- [ ] Show token usage / cost estimate in dev mode
- [ ] Add rate limiting / debounce on submit
- [ ] Error boundary for failed API calls

## Phase 5: PDF Export 🔲

- [ ] Install `@react-pdf/renderer` or use `html2pdf.js`
- [ ] Design PDF template with CoodyFitness branding
- [ ] Add "Download as PDF" button to ResultCard
- [ ] Include user name/date in PDF header
- [ ] Render tables and lists properly in PDF

## Phase 6: User Accounts & History 🔲

- [ ] Set up Supabase or Firebase Auth
- [ ] User registration / login (email + Google)
- [ ] Save generated plans to database
- [ ] Plan history page (list of past plans)
- [ ] Progress log — weekly weight/measurements entry
- [ ] Progress chart (weight over time)
- [ ] Share plan via link

## Phase 7: Advanced Features 🔲

- [ ] Malayalam language toggle
- [ ] Follow-up AI questions on the plan
- [ ] Photo body scan / comparison upload
- [ ] Coach connect marketplace
- [ ] Subscription billing (Razorpay)
- [ ] PWA / mobile app wrapper
