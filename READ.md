Name: Samuel Joseph Pinangay
email-address: pinangayjoel@gmail.com
Phone number: 6468244632
Linkedin: https://www.linkedin.com/in/samuel-pinangay
Github: https://github.com/samuel-joseph

To run application:

To run backend:

- cd backend
- npm i
- npm run start

to run frontend:

- cd frontend
- npm i
- ng serve
- go to browser and open http://localhost:4200

backend http calls
// Raw titles
router.get("/analysis/titles", ecfrController.getTitles);
// Word count analysis (first 10 or single title)
router.get("/analysis/wordcount", ecfrController.getWordCount);
// Historical changes for a title
router.get("/analysis/historical", ecfrController.getHistoricalChanges);
// Checksum analysis all for first 10 titles
router.get("/analysis/checksum", ecfrController.getChecksums);

fronted routes
{ path: '', component: HomeComponent },
{ path: 'titles', component: TitlesComponent },
{ path: 'titles/:id', component: TitleDetailComponent },
{ path: 'statistics', component: StatisticsComponent },
{ path: '\*\*', redirectTo: '' }

API Documentation:
https://www.ecfr.gov/developers/documentation/api/v1#/Versioner%20Service/get_api_versioner_v1_full__date__title__title__xml

Feedback:

- This is the ideal coding assessment/challenge for me, I have been applying to many swe roles and this challenge by far truly gauges my capabilites and expertise as a fullstack engineer. I had so much fun with this coding assessment and I am really thankful for the opportunity.

Duration (Updated):

- Backend took me about (prviously 3.5) 4.5 hours to figure out and frontend around (previously 2) 2.5 hours so around 7hours.
- I uploaded a new zipfile because I am not actually utilizing the data.json from the backend so I made adjustments specifically on ecfrService.js and ecfrControllers.js also a little bit on front end as well.

Link for frontend:

- I do not have link to frontend because I am not sure if I am allowed to deploy both my frontend and (especially) the backend. However code is working please do refer the instruction above on how to "run the application".

Home Page
![alt text](screenshots/home.png)

Titles Page
![alt text](screenshots/titles.png)

Statistics Page
![alt text](screenshots/statistics.png)
