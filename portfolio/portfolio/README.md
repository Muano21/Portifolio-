# Blessing Mubvafhi | Space-Themed Portfolio

A modern, interactive personal portfolio with a galaxy theme. It is built with HTML, CSS and JavaScript on the front end and Python (Flask) on the back end.

## Features

- Animated starfield with shooting stars that respond to mouse movement
- Milky Way background on the home page
- Name that types out letter by letter
- Profile photo with Python and C++ icons orbiting on separate lines
- About Me section with skill cards and 3D hover effects
- Download CV button
- Projects section (first missions coming soon)
- Contact form that checks for empty fields and sends messages to my email
- Fully responsive, so it works on phones, tablets and desktops

## Tech Stack

| Area | Tools |
|---|---|
| Front end | HTML5, CSS3, JavaScript |
| Back end | Python, Flask |
| Icons and fonts | Devicon, Google Fonts |

## Project Structure

```
portfolio/
├── app.py               # Flask server and contact form handler
├── requirements.txt     # Python dependencies
├── templates/
│   └── index.html       # Main page
└── static/
    ├── style.css        # Styling and animations
    ├── script.js        # Starfield, typing effect and form logic
    ├── cv.pdf           # My CV
    └── img/
        └── photo.jpg    # Profile photo
```

## Run It Locally

1. Clone the repository:
   ```
   git clone https://github.com/YOUR-USERNAME/YOUR-REPO.git
   cd YOUR-REPO
   ```
2. Install the dependencies:
   ```
   py -m pip install -r requirements.txt
   ```
3. Set up the contact form email (PowerShell). Use a Gmail [App Password](https://myaccount.google.com/apppasswords), not your normal password:
   ```
   $env:GMAIL_ADDRESS="youremail@gmail.com"
   $env:GMAIL_APP_PASSWORD="your16letterpassword"
   ```
4. Start the site:
   ```
   py app.py
   ```
5. Open http://127.0.0.1:5000 in your browser.

## About Me

I am a first-year Computer Science and Applied Mathematics student at the University of the Witwatersrand (Wits), exploring software, data and cyber security. I am building my skills in Python, C++, data structures and algorithms.

## Connect

- LinkedIn: [Blessing Mubvafhi](https://www.linkedin.com/in/blessing-mubvafhi-874484346)
- GitHub: [YOUR-USERNAME](https://github.com/Muano21)