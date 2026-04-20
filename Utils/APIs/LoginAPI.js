class LoginAPI{

    constructor(apiContext,loginPayload)
    {
        this.apiContext=apiContext;
        this.loginPayload=loginPayload;

    }
    async getToken() 
    {
        const Loginresp = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
            {
                data: this.loginPayload
            })
            
        const loginjsonresp = await Loginresp.json();
        const token = loginjsonresp.token;
        console.log(token);
        return token
    }
}
module.exports={ LoginAPI };