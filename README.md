# Loan Application Status Checker

A modern, accessible web application that allows users to check their loan application status by entering their phone number or application ID. Built with Next.js 15, TypeScript, and Tailwind CSS.

![Loan Status Checker](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?style=flat-square&logo=tailwind-css)

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [How to Use](#how-to-use)
- [Validation Rules](#validation-rules)
- [Mock Data](#mock-data)
- [Accessibility](#accessibility)
- [Future Enhancements](#future-enhancements)

## ✨ Features

- **Dual Search Options**: Search by phone number or application ID
- **Real-time Validation**: Client-side validation with helpful error messages
- **Responsive Design**: Mobile-first, works seamlessly on all devices
- **Accessible**: WCAG AA compliant with screen reader support
- **Status-Specific Information**: Different details shown based on loan status
- **Modern UI**: Clean, minimalist design with smooth animations
- **Loading States**: Visual feedback during search operations

## 🛠 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Font**: Inter (Google Fonts)

## 📁 Project Structure

```
loan-checker/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main search page
│   └── globals.css         # Global styles and animations
├── components/
│   ├── SearchForm.tsx      # Search form with validation
│   ├── StatusCard.tsx      # Loan status display card
│   └── ErrorMessage.tsx    # Error/info message component
├── lib/
│   ├── types.ts           # TypeScript type definitions
│   ├── mockData.ts        # Mock loan applications data
│   └── validation.ts      # Validation and formatting utilities
├── tailwind.config.ts     # Tailwind configuration
└── README.md              # Project documentation
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm, yarn, or pnpm

### Installation

1. Clone the repository:

```bash
git clone https://github.com/byronkimani/loan-checker.git
cd loan-checker
```

2. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📖 How to Use

### Searching by Phone Number

1. Select "Phone Number" as the search type
2. Enter a 10-digit phone number (starting with 0 or 1)
3. Click "Check Status"

**Example phone numbers to test:**

- `0712345678` - Approved loan
- `0723456789` - Under review
- `0734567890` - Pending
- `0745678901` - Rejected

### Searching by Application ID

1. Select "Application ID" as the search type
2. Enter an application ID (minimum 5 characters, alphanumeric)
3. Click "Check Status"

**Example application IDs to test:**

- `LN-A12B3C` - Approved loan
- `LN-D45E6F` - Under review
- `LN-G78H9I` - Pending
- `LN-J12K3L` - Rejected

## ✅ Validation Rules

### Phone Number Validation

- **Required**: Cannot be empty
- **Format**: Must be exactly 10 digits
- **Pattern**: Must start with 0 or 1 (Kenyan format)
- **Characters**: Only numeric digits allowed
- **Input Masking**: Non-numeric characters are automatically filtered out

### Application ID Validation

- **Required**: Cannot be empty
- **Minimum Length**: At least 5 characters
- **Format**: Alphanumeric characters and hyphens only
- **Case**: Case-insensitive search

## 📊 Mock Data

The application includes 20 mock loan applications with the following statuses:

- **Approved** (5 applications): Shows expected disbursement dates
- **Rejected** (3 applications): Shows rejection reasons
- **Pending** (6 applications): Shows required documents
- **Under Review** (6 applications): Shows documents under review

Each application includes:

- Application ID
- Phone number
- Applicant name
- Loan amount (KES)
- Application date
- Loan type (Personal, Business, Mortgage, Education)
- Status-specific information
- Loan officer contact

### All Test Data

| Phone Number | Application ID | Status       | Loan Type      |
| ------------ | -------------- | ------------ | -------------- |
| 0712345678   | LN-A12B3C      | Approved     | Personal Loan  |
| 0723456789   | LN-D45E6F      | Under Review | Business Loan  |
| 0734567890   | LN-G78H9I      | Pending      | Personal Loan  |
| 0745678901   | LN-J12K3L      | Rejected     | Mortgage       |
| 0756789012   | LN-M45N6O      | Approved     | Mortgage       |
| 0767890123   | LN-P78Q9R      | Under Review | Education Loan |
| 0778901234   | LN-S12T3U      | Pending      | Business Loan  |
| 0789012345   | LN-V45W6X      | Approved     | Personal Loan  |
| 0701234567   | LN-Y78Z9A      | Rejected     | Personal Loan  |
| 0722334455   | LN-B12C3D      | Approved     | Business Loan  |
| 0733445566   | LN-E45F6G      | Under Review | Mortgage       |
| 0744556677   | LN-H78I9J      | Pending      | Education Loan |
| 0755667788   | LN-K12L3M      | Approved     | Personal Loan  |
| 0766778899   | LN-N45O6P      | Rejected     | Personal Loan  |
| 0777889900   | LN-Q78R9S      | Under Review | Business Loan  |
| 0788990011   | LN-T12U3V      | Pending      | Personal Loan  |
| 0700112233   | LN-W45X6Y      | Approved     | Mortgage       |
| 0711223344   | LN-Z78A9B      | Under Review | Personal Loan  |
| 0722334466   | LN-C12D3E      | Pending      | Business Loan  |
| 0733445577   | LN-F45G6H      | Approved     | Business Loan  |

## ♿ Accessibility

This application follows WCAG 2.1 Level AA guidelines:

- **Keyboard Navigation**: Full keyboard support with visible focus indicators
- **Screen Readers**: Proper ARIA labels and roles throughout
- **Semantic HTML**: Correct use of headings, sections, and landmarks
- **Color Contrast**: All text meets WCAG AA contrast ratios
- **Skip Link**: "Skip to main content" link for keyboard users
- **Form Labels**: All inputs properly labeled and described
- **Error Messages**: Announced to screen readers via `role="alert"`
- **Reduced Motion**: Respects user's motion preferences

### Screen Reader Support

- VoiceOver (macOS/iOS)
- NVDA (Windows)
- JAWS (Windows)
- TalkBack (Android)

## 🔮 Future Enhancements

When the real API becomes available, the following changes will be needed:

### Backend Integration

1. **Replace Mock Data**:
   - Remove `findLoanApplication` function from `mockData.ts`
   - Create an API service module (`lib/api.ts`)
   - Implement `fetchLoanApplication` function with real API calls

2. **API Service Example**:

```typescript
// lib/api.ts
export async function fetchLoanApplication(
  searchType: "phone" | "applicationId",
  searchValue: string,
): Promise<LoanApplication> {
  const endpoint =
    searchType === "phone"
      ? `/api/loans/by-phone/${searchValue}`
      : `/api/loans/by-id/${searchValue}`;

  const response = await fetch(endpoint);
  if (!response.ok) {
    throw new Error("Application not found");
  }
  return response.json();
}
```

3. **Update Search Handler**:

```typescript
// In app/page.tsx
const result = await fetchLoanApplication(searchValue, searchType);
```

### Additional Features

- **Authentication**: User login for personalized dashboard
- **Document Upload**: Allow users to submit required documents
- **Email Notifications**: Send status updates to applicants
- **Application History**: Show timeline of status changes
- **Multi-language Support**: Add support for Swahili and other languages
- **Print Functionality**: Print loan status for records
- **SMS Integration**: Send status updates via SMS
- **Advanced Search**: Filter by date range, loan type, etc.

### Design Decisions

1. **No localStorage**: Intentionally avoided to keep the architecture clean for API integration
2. **Client Components**: Used `'use client'` for interactive components while keeping the architecture SSR-ready
3. **TypeScript**: Strict typing for better developer experience and fewer runtime errors
4. **Tailwind Utility-First**: Rapid development with consistent design system
5. **Accessibility-First**: Built with screen readers and keyboard navigation in mind from the start

## 🐛 Known Limitations

- Mock data is hardcoded (will be replaced with API)
- No data persistence between sessions
- Limited to 20 test applications
- No authentication/authorization
- No real-time updates (polling or WebSocket)

## 👤 Author

Byron Kimani

---

**Note**: This is a demonstration project with mock data. In production, all searches would be authenticated and connected to a real backend API.
