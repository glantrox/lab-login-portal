# Lab Computer Login Portal

This project is a lab computer login portal designed for students. It provides a user-friendly interface for students to log in and access lab resources.

## Project Structure

```
lab-login-portal
├── public
│   ├── css
│   │   └── styles.css
│   ├── js
│   │   └── main.js
│   └── index.html
├── src
│   ├── config
│   │   └── db.config.js
│   ├── controllers
│   │   └── auth.controller.js
│   ├── middleware
│   │   └── auth.middleware.js
│   ├── models
│   │   └── user.model.js
│   ├── routes
│   │   └── auth.routes.js
│   └── server.js
├── .env
├── package.json
└── README.md
```

## Features

- User authentication (login and registration)
- Form validation
- Responsive design
- Middleware for route protection

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd lab-login-portal
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Set up your environment variables in the `.env` file.

5. Start the server:
   ```
   npm start
   ```

## Usage

- Open your web browser and navigate to `http://localhost:3000` to access the login portal.
- Use the login form to authenticate or register as a new user.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License.