# How to run .ts file ==> npx tsx file.ts
# Difference between ==> npx tsx and npx tsc
Ans. "tsc" used to generate <.js> file and check errors in the .ts file (ts compile)
"tsx" used to execute the .ts file (ts execute)

# Node.js used to execute <.js> and <.ts> files outside of browsers and on the desktop. 
# Like Javac(jre/jdk) is used to complie .class java file into computer bytecode.
# All browsers can natively run <.js> files directly inside the browser using engine

# Different ways to execute/run the <.js> file 
1. Inside the Browser
Create a index.html file and link the <.js> file into the <script> tag
<script src=file.js></script>
Double click on the "index.html" to execute/run the <.js> file

2. Outside of the browser 
-- Install Node.js on the computer 
-- Node.js is a standalone runtime environment that takes Chrome's V8 JavaScript engine and puts it on your local machine.
-- It allows you to run JavaScript code directly on your computer (for backend apps, scripts, or automated tests like Playwright) without needing a browser open.
-- then on the Vs code terminal run this command "node file.js"

# <.ts> file is not directly executed instead it is first needs to be converted into the <.js> file by stripping all the TS methods.
example: node file.ts will fail as Node.js encounter syntax it doesn't understand (like interface or : string) and throws a SyntaxError
correct way to run <.ts> file
npx tsx file.ts

# <tsconfig.json> configuration is used to tell editor where is the file and what rules to enforce
Similarly, Build Path / pom.xml / .classpath tells Eclipse where your source files are and what Java version to use
example "no emmit": true ==> This explicitly tells tsc: "Just check my code for type errors, but don't actually generate the .js files.