//command to run the .ts file-->npx tsx tests/typeScriptFunctions/file_folder_operations.ts

import path from 'path';
import fs from 'fs';

// function test ()
// {
// console.log('Inside fun Test');
// };
// console.log('Outside fun Test', test());

//console.log((path.join(__dirname, 'sample.txt')));
//output-->/Users/ashitoshgajare/Desktop/Ashitosh/Interviews/Playwright/playwrightMyWorkspace/tests/typeScriptFunctions/sample.txt

//console.log((path.resolve(__dirname, 'sample.txt')));
//output-->same output as previous one

//console.log((path.join(__dirname, 'auth', 'sample.txt')));
//console.log((path.resolve(__dirname, 'auth', 'sample.txt')));
//Both will reproduce same path
//output-->/Users/ashitoshgajare/Desktop/Ashitosh/Interviews/Playwright/playwrightMyWorkspace/tests/typeScriptFunctions/auth/sample.txt
//path.join()-->takes current working directory(where file_folder_operation.ts located) path to join
//Curren File Location-->Users/ashitoshgajare/Desktop/Ashitosh/Interviews/Playwright/playwrightMyWorkspace/tests/typeScriptFunctions

//console.log((path.resolve('auth', 'sample.txt')));
//output-->/Users/ashitoshgajare/Desktop/Ashitosh/Interviews/Playwright/playwrightMyWorkspace/auth/sample.txt
//path.resolve()-->takes absolute path where the Terminal is located and then joins
//Terminal location-->/Users/ashitoshgajare/Desktop/Ashitosh/Interviews/Playwright/playwrightMyWorkspace

console.log((path.resolve('/Users', 'auth', 'sample.txt')));
console.log((path.join('/Users', 'auth', 'sample.txt')));