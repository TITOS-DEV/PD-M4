# PERFORMANCE TEST MODULE 4: DATABASES
## Brief Description: A database backend built in Node.js to load data via CSV into a MySQL database

## TECHNOLOGIES USED
1. JAVASCRIPT
2. POSTGRES
3. EXPRESS
4. MULTER
5. DOCKER
6. SQL
7. JSON
8. NODE.JS

## PREREQUISITES

## STEP-BY-STEP INSTALLATION AND CONFIGURATION

1. Open the terminal
2. Initialize node.js: **npm init -y**
3. Install dependencies with the versions specified in the **package.json**: npm i csv-parse pg multer express mongodb dotenv

## WHAT DOES IT DO?

The system connects to a local server created with environment variables for enhanced security. It connects to a PostgreSQL database and a MongoDB for logs. It also performs functions such as inserting bulk data from CSV files using the Multer dependency. Additionally, it retrieves data through any query the client wishes to execute, generating consistent reports.

## HOW DOES IT WORK?

The server.js connects to the dependencies using `require`. Then, it connects to the supplied database (in this case, PostgreSQL) via a pool. Finally, it inserts data into the database using REST APIs with `.post` endpoints, generating bulk data insertions.

## CREDITS

Jhonatan Erley Cadavid Betancur
McCarthy Cohort 6
PM
