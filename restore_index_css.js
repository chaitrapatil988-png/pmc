const fs = require('fs');

let refactor = fs.readFileSync('refactor_home.js', 'utf8');
const styleStart = refactor.indexOf('const newStyle = `<style>');
const styleEnd = refactor.indexOf('</style>`;', styleStart);
let styleBlock = refactor.substring(styleStart + 18, styleEnd + 8);

let currentHTML = fs.readFileSync('index.html', 'utf8');
const headEnd = currentHTML.indexOf('</head>');

if (headEnd !== -1) {
    if (!currentHTML.includes(':root')) {
        currentHTML = currentHTML.substring(0, headEnd) + '\n' + styleBlock + '\n' + currentHTML.substring(headEnd);
        fs.writeFileSync('index.html', currentHTML);
        console.log('Restored CSS for index.html');
    } else {
        console.log('index.html already has CSS');
    }
}
