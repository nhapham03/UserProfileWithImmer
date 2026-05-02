# User Profile With Immer

## Overview

This React app demonstrates how to manage and update nested state using the `useImmer` hook. Users can update contact details and toggle preferences, while seeing real-time updates of the state.

## Features

- Manage nested state using `useImmer`
- Update phone number and address
- Toggle newsletter subscription
- Display current state in real-time using JSON format

## Technologies Used

- React
- Vite
- use-immer
- JavaScript (ES6)
- JSX

## Installation

1. Install dependencies:
   npm install

2. Install use-immer:
   npm install use-immer

## Running the App

Start the development server:
npm run dev

Open the localhost URL shown in your terminal.

## File Structure

src/
App.jsx
UserProfileWithImmer.jsx
main.jsx

## Test Cases

### Normal Test Cases

1. Update Phone Number
   Steps:

- Enter a new phone number (e.g., 206-555-1234)

Expected Result:

- Phone number updates in UI
- JSON output reflects the change

2. Update Address
   Steps:

- Enter a new address (e.g., 123 Main St, Seattle, WA)

Expected Result:

- Address updates in UI
- JSON output reflects the change

3. Toggle Newsletter
   Steps:

- Click the newsletter checkbox

Expected Result:

- Value switches between true/false
- JSON output updates correctly

### Edge Test Cases

1. Empty Phone Input
   Steps:

- Delete the phone number completely

Expected Result:

- App does not crash
- Phone value becomes ""

2. Very Long Address
   Steps:

- Enter a very long address string

Expected Result:

- App still works normally
- Full address is displayed in JSON

3. Invalid Phone Input
   Steps:

- Enter letters/symbols (e.g., abc-###-1234)

Expected Result:

- App does not crash
- Value is stored as entered (unless validation is added)

## Demonstration Checklist

- App runs successfully
- Inputs update state correctly
- Checkbox toggles correctly
- JSON output updates in real-time
- 3 normal test cases demonstrated
- 3 edge test cases demonstrated

## Conclusion

This project demonstrates how useImmer simplifies updating deeply nested state in React. It allows direct mutation of a draft state while maintaining immutability behind the scenes.

## Video Demo

https://youtu.be/vZaG1Kw2xCQ
