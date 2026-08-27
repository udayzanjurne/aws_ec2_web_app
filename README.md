# AWS EC2 Web Application

A simple responsive web application created using HTML, CSS and
JavaScript and deployed on an AWS EC2 Ubuntu server.

## Project Features

- Responsive UI
- Interactive JavaScript button
- Health-check page
- Nginx web server
- AWS EC2 deployment
- GitHub-ready project structure

## Technologies

- HTML5
- CSS3
- JavaScript
- Git
- GitHub
- AWS EC2
- Ubuntu
- Nginx

## Project Structure

aws-ec2-web-app/

├── index.html
├── health.html
├── README.md
├── .gitignore
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
└── assets/
    └── images/
        └── .gitkeep

## Run Locally

Open index.html in a web browser.

Or use VS Code Live Server.

## AWS Deployment

The application can be deployed on an Ubuntu EC2 instance
using Nginx.

Basic deployment flow:

Local PC
    |
    v
GitHub
    |
    v
AWS EC2
    |
    v
Nginx
    |
    v
Web Browser

## Health Check

After deployment:

http://YOUR_EC2_PUBLIC_IP/health.html

## Author

Uday