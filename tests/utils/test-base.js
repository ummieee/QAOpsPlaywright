const base  = require('@playwright/test');

exports.customTest = base.test.extend({
    testDataForOrder: {
        username: "ukumeshnaik@gmail.com",
        password: "Umesh@9632",
        product: "ZARA COAT 3"
    }
})