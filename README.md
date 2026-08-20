# My Portfolio Website (HTML + CSS + Node.js + MySQL)

No PHP used - the backend is plain Node.js (Express) talking to MySQL.

## Files
- `index.html` - Homepage (About, Skills, Projects, Contact form)
- `style.css` - All styling
- `script.js` - Sends the contact form data to the Node.js API
- `server.js` - Express server + MySQL connection + /api/contact endpoint
- `package.json` - Node.js project dependencies
- `database.sql` - Creates the database and messages table

## How to run it locally

1. Install Node.js from https://nodejs.org (if not already installed).
2. Install MySQL (e.g. via XAMPP/MySQL Installer/Workbench) and start the MySQL service.
3. Create the database:
   - Open MySQL Workbench, phpMyAdmin, or the mysql command line.
   - Run the contents of database.sql to create portfolio_db and the messages table.
4. Open a terminal in this folder and install dependencies:
   npm install
5. Update credentials if needed in server.js (user / password fields - defaults assume root with no password).
6. Start the server:
   npm start
   You should see "Server running at http://localhost:3000".
7. Open the site: go to http://localhost:3000 in your browser.
8. Fill out the contact form - messages are saved into the messages table in portfolio_db.

## Customize
- Replace "Your Name" and the placeholder project descriptions in index.html with your own details.
- Update colors in style.css (main accent color is #6c63ff).
