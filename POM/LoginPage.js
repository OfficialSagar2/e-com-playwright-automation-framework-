class LoginPage{

    constructor(page)
    {
        this.page=page;
        this.username= page.locator("#userEmail");
        this.paswword= page.locator("[type='password']")
        this.errorMessage = page.locator("#toast-container"); 
        this.emailErroMsg = page.locator("text=*Email is required");
        this.pwdErroMsg = page.locator("text=*Password is required")
        this.loginButton = page.locator("#login")
    }

async validLogin(username,password)
{
    await this.username.fill(username);
    await this.paswword.fill(password);
    await this.loginButton.click();

}
async goTo()
{
    await this.page.goto("https://rahulshettyacademy.com/client/");
}
}

module.exports={LoginPage};