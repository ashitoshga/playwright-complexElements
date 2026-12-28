interface TestResult {
    testName: string;
    status: "Passed" | "Failed" | "Skipped";
    duration: number;
    errorMsg?: string;
    readonly timeStamp: Date;
}

const result: TestResult = {
    testName: "Login",
    status: "Skipped",
    duration: 1200,
    timeStamp: new Date()
}
console.log('Test result from interface is', result);

type TestEnvironment = "dev" | "sharedTest" | "preprod";
const testEnv:TestEnvironment = "preprod";
console.log('Test env from type is', testEnv);

//Extend interface
interface Base {
    passedCount: number;
}

interface TestSuit extends Base {
    name: string;
    testCount: number;
}
const suite: TestSuit = {
    name: "Functional Test",
    passedCount: 2,
    testCount: 10
}
console.log('suits extends Base value is', suite)

type Product = {
    id: string;
    title: string;
    price?: number;
    inStock: boolean;
}
const ElectronicProduct: Product = {
    id: "124",
    title: "Laptop",
    inStock: true
}
console.log('Product with optional price value from type is', ElectronicProduct);

//intersection with Type only...type can not extend like interface
type Person = {
    name: string;
    age: number;
}
type Employee = Person & {
    empID: string;
    department: string;
}
const emp: Employee = {
    name: "John",
    empID: "125",
    age: 37,
    department: "IT"
}
console.log('Employee using type intersection is ', emp);



