# Personal Expense Tracker

A local relational mobile application built with **React Native (Expo)** and **SQLite** as part of the Mobile Application Development practical session (Practical 08).

## Overview
This application helps users record, manage, and track their daily expenses locally on their mobile device. All data is stored persistently using an offline SQLite database (`expo-sqlite`), ensuring that records remain saved even after closing the app.

## Features Implemented
- **Add New Expenses:** Record expenses with a title, amount, category (`Food`, `Transport`, `Bills`, `Other`), and automatic date stamping with input validation.
- **View & Real-Time Summary:** Displays the list of recorded expenses and dynamically calculates the total spent amount using SQL aggregate queries (`SUM`).
- **Filter & Search:** Filter expenses by category or search for specific transactions by title in real time.
- **Edit & Update:** Tap any expense card to load its details into the form and update existing records in the database.
- **Delete Expenses:** Remove unwanted expense entries individually from the local database.

## Project Structure
```text
├── src/
│   ├── app/
│   │   ├── _layout.tsx    # Wraps the app with SQLiteProvider and sets up navigation
│   │   └── index.tsx      # Main UI, state management, and event handlers
│   └── db/
│       └── database.ts    # SQLite table creation and CRUD query functions
└── Output_Screens/        # Application UI screenshots