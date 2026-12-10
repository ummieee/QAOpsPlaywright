import {test as baseTest} from '@playwright/test';
import test from 'node:test';

interface TestDataForOrder{
    username:string;
    password:string;
    product:string;
}

export const customTest = baseTest.extend<{testDataForOrder:TestDataForOrder}>({
    testDataForOrder: {
        username: "ukumeshnaik@gmail.com",
        password: "Umesh@9632",
        product: "ZARA COAT 3"
    }
})