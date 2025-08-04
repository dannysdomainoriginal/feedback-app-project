## Heyy

Welcome to this small project I made after taking a break from web dev
The goal was to refresh my knowledge on Nodejs, file-based databases, file upload through forms and routing

**All pages made on the frontend were made by ChatGPT, using Bootstrap**
All though some extra customizations were required from me for the app to work properly

## This is a feedback project
---

It is a server generated site with two pages: 

- a feedback form page (index.html) where you submit a feedback
- an admin dashboard with login functionality

### Feedback Page
This is where you fill in a form, upload an image related to your feedback or suggestion and click submit

If you manage to pass all the submission checkpoints such as 
- file size, 
- password (there is a pre-existing list of password that your password entry must match),
- no empty input fields
- input type, only image types allowed

Then your feedback will be recorded on the database :smile:


### Admin Dasboard
This dashboard is blocked by a login validation, then the main dashboard is rendered

Here you can:
- edit
- delete
- filter through

all feedbacks in the database
This will reflect properly on both frontend and in the file database ( ie feedbackData.json in the models folder )

### Technologies Used
- HTML, CSS
- Typescript
- Nodejs & Express
- uuid
- express-fileupload
- .env

#### All frontend js files and backend functionalities were properly modularized

Check out the project at ____, where I have it hosted
Bye :love_letter: