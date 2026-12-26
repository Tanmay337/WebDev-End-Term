# Experiment 3 — HTML5 Form & Validation (Viva Notes)
**Student:** Tanmay Gupta | **Course:** ESC-101L Internet & Web Basics Lab

## Viva Questions & Answers

### 1. How does built-in HTML5 form validation work without JavaScript?
Attributes like `required`, `minlength`, `maxlength`, `min`, `max`, `pattern`, and specialized input types (`email`, `tel`, `date`, `number`) let the browser automatically check user input before submission and display native error prompts if any rule fails.

### 2. What is the difference between `GET` and `POST` in a `<form>`?
`GET` appends form values directly to the URL query string, making it visible in browser history and suitable only for non-sensitive searches. `POST` sends form data inside the HTTP request body, which keeps sensitive inputs like passwords out of the URL and supports larger payloads.

### 3. Why should every input have a matching `<label for="...">` and why use `<fieldset>`?
Linking `<label for="id">` to an input's `id` lets users click the label text to focus the field and tells screen readers what each control asks for. `<fieldset>` and `<legend>` group related inputs (such as Personal Information vs. Preferences) logically for both visual clarity and accessibility.
