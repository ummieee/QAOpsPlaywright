class ApIUtils{

    constructor(APIContext, loginPayload){
        this.APIContext = APIContext;
        this.loginPayload = loginPayload;
    }

    async getToken()
    {
        const loginResponse = await this.APIContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
            {
                data:this.loginPayload
            }
        )
            const loginResponseInJSOn = await loginResponse.json();
            const token  = loginResponseInJSOn.token;
            console.log(token);
            return token;
    }
    async createOrder(orderPayload){
        const response = {};
        response.token = await this.getToken();
        const orderRespose = await this.APIContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",{
                data:orderPayload,
                headers:{
                    'Authorization':response.token,
                    'content-type':'application/json'
                },
            })
            
            const orderResponseJson = await orderRespose.json();
            console.log(orderResponseJson);
            const orderId = orderResponseJson.productOrderId[0];
            response.orderId = orderId;
            console.log(orderId);
        return response;
    }
}
module.exports = ApIUtils;