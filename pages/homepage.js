const MainMenu = require('../locators/homelocator');

class HomePage {

    constructor(page){

        this.page = page;

    }

    async SelectMainMenu(ClickMenu){

        const menus = this.page.locator(MainMenu.mainmenu);
      //  await menus.screenshot({path: 'C:/Users/Dhiyan/Desktop/orangehrm/screenshots/DeviceMotionEvent.png'});

        const countmenu = await menus.count();

       console.log(`Total Menus: ${countmenu}`);

        for(let i = 0; i < countmenu; i++){

            const demo = await menus.nth(i).textContent();

            console.log(demo);

            if(demo === ClickMenu){

            await menus.nth(i).click();
            
            //console.log('magesh')
        
            break;


            }
        }

    }

}

module.exports = { HomePage };