# Notes App

A lightweight and responsive web-based Notes App built using **HTML, CSS, and Vanilla JavaScript**. This application allows users to create, view, search, edit, and delete notes through a simple and intuitive interface.

## Overview

The Notes App is designed to provide users with a simple platform for managing their daily notes and important information. It offers essential note-management functionalities without requiring any external libraries, frameworks, or backend services.

The application dynamically displays notes, supports real-time searching, and provides an automatically updated note counter. Its responsive layout and light/dark theme support ensure a comfortable user experience across different screen sizes and system preferences.

## Features

- **Create Notes:** Add new notes with a title and description.
- **View Notes:** Display all created notes in an organized card-based layout.
- **Edit Notes:** Modify existing note titles and descriptions using the inline editing feature.
- **Delete Notes:** Remove unwanted notes instantly.
- **Search Notes:** Find specific notes using keywords from their titles or descriptions.
- **Dynamic Note Counter:** Automatically displays the total number of notes.
- **Responsive Design:** Adapts the layout to different screen sizes.
- **Light and Dark Theme:** Automatically adjusts the interface based on the user's system theme preference.
- **Empty State Message:** Displays a helpful message when no notes are available.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Structures the application and its elements. |
| CSS3 | Handles styling, layout, responsiveness, and themes. |
| JavaScript (Vanilla JS) | Implements note management and interactive functionality. |


## How It Works

### 1. Adding Notes
- Users can enter a title and description in the note creation form.
- The title field is mandatory, with a maximum length of 80 characters.
- When the Add Note button is clicked, JavaScript prevents the default form submission.
- The new note is added to the beginning of the notes array.
- The input fields are cleared, and the updated notes are displayed.

### 2. Displaying Notes
- The `showNotes()` function dynamically displays the notes.
- Each note is presented inside an individual card.
- The card contains the note title, description, Edit button, and Delete button.
- The application updates the note counter whenever the notes are rendered.

### 3. Editing Notes
- Each note contains an Edit button.
- Clicking Edit makes the title and description editable directly within the note card.
- The button changes to Save.
- Clicking Save updates the corresponding note in the JavaScript array and disables inline editing.

### 4. Deleting Notes
- Each note contains a Delete button.
- Clicking Delete removes the selected note using JavaScript's `splice()` method.
- The application refreshes the displayed notes automatically.

### 5. Searching Notes
- The search bar allows users to search through their existing notes.
- Search is performed using both the title and description.
- The search is case-insensitive.
- Results are updated dynamically while the user types.

### 6. Dynamic Note Counter
- The application displays the total number of notes.
- The counter updates whenever a note is added or deleted.


## Current Limitations

- Notes are stored in a JavaScript array and are not permanently saved.
- Refreshing or reopening the page clears all previously created notes.
- The application does not currently include user authentication or cloud synchronization.
- Notes are managed locally within the current browser session.

## Future Enhancements

The project can be extended with the following features:

- Integrate Local Storage to preserve notes after refreshing the page.
- Add note categories and tags for better organization.
- Implement pinning and archiving functionality.
- Add customizable note colors.
- Include date and time information for each note.
- Add user authentication and cloud-based storage.
- Implement export and import options for notes.

