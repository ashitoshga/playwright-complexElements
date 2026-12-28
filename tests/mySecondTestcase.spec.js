require('@playwright/test');
const { test, expect } = require("@playwright/test");
const{sample1, sample2}=require('./demo-pageLibrary/hello');
sample1()
/*test('testcase1',()=>{

    console.log('testcase1 log')
    sample1()
})*/