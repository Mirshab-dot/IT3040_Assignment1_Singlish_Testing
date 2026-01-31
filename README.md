# IT3040 Assignment 1 - Singlish to Sinhala Translator Testing

## Student Information
- **Registration Number**: IT23662582
- **Assignment**: ITPM Assignment 1 - Testing SwiftTranslator

## Project Description
This project contains automated tests for the Singlish to Sinhala translator available at https://www.swifttranslator.com/

## Test Coverage
- **24 Positive Test Cases**: Scenarios where the system correctly converts Singlish to Sinhala
- **10 Negative Test Cases**: Scenarios where the system fails or behaves incorrectly
- **1 UI Test Case**: Testing real-time output update behavior

Total: **35 automated test cases**

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm

### Steps
1. Clone this repository
2. Navigate to the project directory
3. Install dependencies:
```bash
   npm install
```

## Running the Tests

To run all tests:
```bash
npx playwright test
```

To run tests with UI (headed mode):
```bash
npx playwright test --headed
```

To run a specific test file:
```bash
npx playwright test all-tests.spec.js
```

## Project Structure
```
IT3040_Assignment1_IT23662582/
├── tests/
│   └── all-tests.spec.js    # All 35 test cases
├── playwright.config.js      # Playwright configuration
├── package.json              # Project dependencies
└── README.md                 # This file
```

## Test Results
All test results are documented in the Excel file: `IT23662582_TestCases.xlsx`