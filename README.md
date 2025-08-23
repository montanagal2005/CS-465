# CS-465

<b>Architecture</b>

•	Compare and contrast the types of frontend development you used in your full stack project, including Express HTML, JavaScript, and the single-page application (SPA).

•	Why did the backend use a NoSQL MongoDB database?

 &emsp; In the full stack project, different approaches to frontend development were used, each with unique advantages. The Express HTML pages were rendered on the server and sent to the browser, providing a straightforward way to display information but requiring a new request for each page load. JavaScript allowed for more interactive elements on those pages, giving users a smoother experience without needing constant page reloads. The Angular Single Page Application (SPA) built on these strengths by delivering a fully dynamic and responsive interface that only loads once, with future interactions happening instantly in the browser. On the backend, a NoSQL MongoDB database was chosen because it stores data in a flexible, document-based structure, making it easier to handle the varied and evolving data types in the project. This design allowed for faster development and simpler scalability compared to a traditional relational database.

<b>Functionality</b>

•	How is JSON different from Javascript and how does JSON tie together the frontend and backend development pieces?

•	Provide instances in the full stack process when you refactored code to improve functionality and efficiencies, and name the benefits that come from reusable user interface (UI) components.

 &emsp; JSON is different from JavaScript in that it is a lightweight data format used strictly for storing and exchanging information, while JavaScript is a full programming language used to create logic and interactivity in web applications. JSON plays a critical role in tying together the frontend and backend by serving as the standard format for requests and responses between the client and the server. For example, when the SPA sends a request to the Express API, the backend responds with JSON that the Angular frontend can easily parse and display to the user. During the full stack development process, several instances required refactoring code to improve efficiency, such as simplifying repeated logic in service calls or restructuring how data was passed between components to reduce redundancy. Creating reusable UI components in Angular further improved functionality by allowing shared pieces, like navigation bars or form inputs, to be maintained in a single place and used across multiple pages. This not only streamlined development but also ensured consistency in the user experience and reduced the risk of errors when making updates.
 
<b>Testing</b>

•	Methods for request and retrieval necessitate various types of API testing of endpoints, in addition to the difficulties of testing with added layers of security. Explain your understanding of methods, endpoints, and security in a full stack application.

&emsp; In a full stack application, methods, endpoints, and security work together to control how data is requested, retrieved, and protected. Methods such as GET, POST, PUT, and DELETE define the type of action being taken, whether it is retrieving information, creating new data, updating existing records, or removing entries from the database. Endpoints act as the specific routes in the API where these methods are directed, each designed to handle a particular operation. On our project these are endpoints such as /api/trips for listing trips or /api/register for creating a new user. Security adds an additional layer of complexity by ensuring only authorized users can access or modify sensitive data. Techniques like JSON Web Tokens (JWT) and middleware authentication protect endpoints by requiring valid credentials before requests can proceed. While this strengthens the application against unauthorized access, it also makes testing more difficult because tools like Postman need proper tokens or headers included with requests. Balancing these elements ensures that the API remains functional, secure, and reliable as it serves as the bridge between the frontend and backend.

<b>Reflection</b>

•	How has this course helped you in reaching your professional goals? What skills have you learned, developed, or mastered in this course to help you become a more marketable candidate in your career field?

 &emsp; This course has taught me a lot of information that I feel will benefit me as I seek to pursue a new career in software engineering. Even if the exact components used in the project are not needed, what they were used for and how they interacted with each other were good examples of how software communicates with the user. The biggest things that stood out to me was learning how to use API endpoints to handle specific routes to methods.
