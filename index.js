const {app , BrowserWindow, protocol} = require('electron');
const {url} = require('url');
const {path} = require('path');

function createWindow(){
    const mainWindow=new BrowserWindow({

        title:"ACHYUTH KARTHIKEYA",
        height:1000,
        width:1000
    });
    mainWindow.loadFile('main.html');
    // const starturl=url.format({
    //     pathname:path.join(__dirname,'main.html'),

    //     protocol:'file',
    // });

    // mainWindow.loadURL(starturl);
}

app.whenReady().then(createWindow);
