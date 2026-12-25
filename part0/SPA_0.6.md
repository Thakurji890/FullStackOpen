```mermaid
sequenceDiagram
    participant browser
    participant server

    Note right of browser: The user enters a note and submits the form
    Note right of browser: The submit event handler calls preventDefault()

    browser->>browser: Create a note object from the form input
    browser->>browser: Add the note to the notes list
    browser->>browser: Rerender the page

    browser->>server: POST https://studies.cs.helsinki.fi/exampleapp/new_note_spa
    Note right of browser: Content-Type is application/json
    Note right of browser: The body contains the note as JSON
    activate server
    server-->>browser: HTTP 201 Created
    deactivate server

    Note right of browser: The page remains loaded with no redirect or page reload
```