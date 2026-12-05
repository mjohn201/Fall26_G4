

Johnson, Malachi

1:53 PM (0 minutes ago)

to me



Project 5 - AI Application Development Prompt



Name: Malachi Johnson

Course: CSCI 4221

Group: Fall 2026 - Group 4

Application: Final Grade Calculator



Section 1: Application Description



The Final Grade Calculator is a mobile application that helps college students figure out what grade they need on their final exam to reach their desired course grade. Students enter their current grade, the weight of their final exam and the grade they want to finish the course with. The application calculates the required final exam score.



Section 2: Product Vision Statement



The goal of the Final Grade Calculator is to provide students with a simple and reliable way to understand their academic standing before final exams. Instead of manually calculating weighted grades, students can use the application to determine what score they need and prepare accordingly.



The application should be easy to navigate and available on both Android and iOS devices.



Section 3: Application Prototypes



The calculator prototype includes the following components:



Application title

Current grade input

Final exam weight input

Desired course grade input

Calculate button

Reset button

Required final exam score display

The home screen should have a simple layout that allows students to enter information and view their results without navigating through multiple screens.



The original Project 2 prototype images should be used as the visual reference when developing the application.



Section 4: Features, Persona, Scenario and User Stories



Features



Enter the current course grade.

Enter the final exam weight.

Enter the desired course grade.

Calculate the required final exam score.

Display the calculated result.

Reset all input fields.

Validate user input.

Notify the user when the desired grade is not achievable without extra credit.

Persona



The intended user is a college student who wants to maintain a certain grade in a course. The student needs a quick way to calculate the score required on a final exam without completing the calculations manually.



Scenario



A student currently has an 85% in a course. The final exam is worth 30% of the overall grade, and the student wants to finish the course with an 88%. The student enters these values into the application and selects Calculate. The application displays that a 95% is needed on the final exam.



User Stories



As a student, I want to enter my current grade so I can calculate my required exam score.

As a student, I want to enter the weight of my final exam so the calculation is accurate.

As a student, I want to enter my desired grade so I can set an academic goal.

As a student, I want to view my required exam score so I know what to aim for.

As a student, I want to reset the calculator so I can enter information for another course.

As a student, I want to receive an error message when I enter invalid information.

Section 5: Architecture Design



The application will be developed using React Native, Expo and TypeScript. React Native allows the application to run on different mobile operating systems using the same codebase.



Presentation Layer



The presentation layer contains the user interface, input fields, buttons and result display. The main screen is located in app/(tabs)/index.tsx.



Application Logic



The application uses React state to store the current grade, final exam weight, desired grade and calculated result.



The required final exam score is calculated using the following formula:



Required Score = (Desired Grade - Current Grade × (1 - Exam Weight)) / Exam Weight



The final exam weight is converted from a percentage to a decimal before performing the calculation.



Data Management



The application stores input values temporarily using React state. A database is not required because the calculator performs its calculations locally.



Development Tools



React Native

Expo

TypeScript

Node.js

Git

GitHub

AI Development Instructions



Generate a working React Native Expo application based on the requirements above. Create a user-friendly home screen with three input fields, a Calculate button and a Reset button.



The Calculate button should perform the weighted grade calculation and display the required final exam score. The Reset button should clear all input fields and the result.



Include input validation and readable styling. The application should run locally using Expo and support Android and iOS devices.

