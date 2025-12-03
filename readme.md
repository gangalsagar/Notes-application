# Note Taking App

This project is a simple yet functional Note Taking App designed to help users create, manage, and organize their notes efficiently. It features a clean user interface and a persistent backend using a JSON file for data storage.

## Detailed Application Flow

1.  **Frontend Interaction**: Users interact with the web interface (HTML/CSS/JS) to view, create, edit, or delete notes.
2.  **API Requests**: The frontend sends HTTP requests (GET, POST, PUT, DELETE) to the backend API endpoints.
3.  **Backend Processing**: The Node.js/Express server receives these requests.
4.  **Data Persistence**: The server reads from and writes to a `notes.json` file to persist data.
5.  **Response**: The server sends back JSON responses to the frontend, which updates the UI dynamically.

## Technology Stack

### Frontend
*   **HTML5**: Structure of the web pages.
*   **CSS3**: Styling and layout (custom `style.css`).
*   **JavaScript (ES6+)**: Client-side logic and API integration (`app.js`).

### Backend
*   **Node.js**: Runtime environment.
*   **Express.js**: Web framework for handling routes and middleware.
*   **File System (fs)**: Native Node.js module for reading/writing the JSON data file.

## Project Structure

```
note-taking-app/
├── node_modules/       # Dependencies
├── public/             # Frontend assets
│   ├── app.js          # Client-side JavaScript
│   ├── index.html      # Main HTML file
│   └── style.css       # Stylesheet
├── notes.json          # JSON file for storing notes data
├── package.json        # Project metadata and dependencies
├── package-lock.json   # Dependency lock file
├── readme.md           # Project documentation
└── server.js           # Backend server entry point
```

## Installation and Setup

Follow these steps to set up the project locally:

1.  **Prerequisites**: Ensure you have Node.js installed on your machine.
2.  **Clone the Repository**:
    ```bash
    git clone <repository-url>
    cd note-taking-app
    ```
3.  **Install Dependencies**:
    ```bash
    npm install
    ```
4.  **Start the Server**:
    ```bash
    npm start
    ```
    The server will start on `http://localhost:3000` (or the port defined in your environment).

5.  **Access the App**: Open your browser and navigate to `http://localhost:3000`.

## Usage Guide

*   **View Notes**: All existing notes are displayed on the main page upon loading.
*   **Add Note**:
    1.  Click the "Add Note" button (or type in the input fields if available).
    2.  Enter a title and body for your note.
    3.  Save the note. It will appear in the list.
*   **Edit Note**:
    1.  Click on an existing note to edit its content.
    2.  Update the title or body.
    3.  Save changes.
*   **Delete Note**:
    1.  Click the delete icon/button on a note.
    2.  Confirm deletion if prompted. The note will be removed permanently.

## Contributing Guidelines

Contributions are welcome! If you'd like to improve this project, please follow these steps:

1.  Fork the repository.
2.  Create a new branch for your feature or bug fix (`git checkout -b feature-name`).
3.  Commit your changes (`git commit -m "Add some feature"`).
4.  Push to the branch (`git push origin feature-name`).
5.  Open a Pull Request.

## License

This project is licensed under the MIT License.
