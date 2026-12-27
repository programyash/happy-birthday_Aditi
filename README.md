# For Aditi, From Yash

The standalone Aditi-Adventure.html opens directly in a modern browser. Download it and open it in Chrome, Edge, Safari or Firefox. In-app attachment viewers can block JavaScript, audio or video. The standalone file contains the personal media. Share it privately.

## Edit the birthday gift

The static source lives alongside this guide. For live development, run `python -m http.server 8080` in this directory, then visit http://localhost:8080. No package installation, accounts, APIs or database are needed. For static hosting, deploy index.html, the JS and CSS files, the two image directories, fonts, licences and the media in this folder.

In quiz-config.js the fourth answer is null. It accepts every choice and counts no marks. To score it later, change null to the exact quoted option text. Run `node build-offline.cjs` in this directory to rebuild the self-contained HTML after editing. Use Node.js 22 or later. The command writes Aditi-Adventure.html in this folder.

## Where things live

- main.js manages the soundtrack, scroll transitions, chapters and film.
- journey.js and journey.css connect the desk, blackboard, tiffin, clock, album, court, locker and chest.
- album.js adds Three.js to the gallery where available. All interactions also work with the CSS gallery.
- challenge.js runs the four questions. court.js handles the runner and shot.
- locker.js preserves the Hindi riddle, timetable, matching puzzle and code.
- studio.js contains the letter and 28-second symbol portrait.

Progress saves under aditi.finalLocker.1 in the current browser when storage is available. A new browser profile starts a fresh journey. The gift does not send quiz answers or progress anywhere. For an unspoiled first visit, use your own profile for testing and give Aditi a fresh copy.

The classroom, court and tiffin illustrations are generated settings. The people in the album, film and portrait are from the original collection. The original instrumental and local fonts are bundled.
