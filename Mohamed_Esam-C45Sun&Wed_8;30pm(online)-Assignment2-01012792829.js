const path = require('path');
const fs = require('fs');
const os = require('os');
const EventEmitter = require('events');

//1. Write a function that logs the current file path and directory.

function pathAndDirectory() {
     console.log({ File: __filename, Dir: __dirname }) 
}
pathAndDirectory();

//2. Write a function that takes a file path and returns its file name. 
const filePath = '/user/files/report.pdf ';
function getFileName(filePath) {
    return path.basename(filePath);
}
console.log(getFileName(filePath));

//3. Write a function that builds a path from an object
const pathObject =  { dir: "/folder", name: "app", ext: ".js"}
function buildPathObj(pathObject){
    return path.format(pathObject);

}
console.log(buildPathObj(pathObject));
//4. Write a function that returns the file extension from a given file path
const filePath2 = "/docs/readme.md";
function getFileExtension(filePath) {
    return path.extname(filePath);
}
console.log(getFileExtension(filePath2));

//5. Write a function that parses a given path and returns its name and ext
const filePath3 = "/home/app/main.js";
function parsePath(filePath) {
    const parsedPath = path.parse(filePath);
    return { Name: parsedPath.name, Ext: parsedPath.ext };
}
console.log(parsePath(filePath3));

//6. Write a function that checks whether a given path is absolute.
const filePath4 = "/home/user/file.txt";

function isAbsolutePath(filePath) {
    return path.isAbsolute(filePath);
}
console.log(isAbsolutePath(filePath4));

//7. Write a function that joins multiple segments
 
function joinSegments(...segments) {
    return path.join(...segments);
}
console.log(joinSegments("src", "components", "App.js"));

//8. Write a function that resolves a relative path to an absolute one.

function resolvePath(relativePath) {
    return path.resolve(relativePath);
}
console.log(resolvePath("./assignment.js"));

//9. Write a function that joins two paths.

function joinTwoPaths(path1, path2) {
    return path.join(path1, path2);
}
console.log(joinTwoPaths("/folder1","folder2/file.txt"));

//10. Write a function that deletes a file asynchronously. 
const filePath5="C:\\Users\\mohamed esam\\Desktop\\Assignment\\Assignment2\\file.txt"
function deleteFileAsync(filePath) {
    fs.unlink(filePath, (err) => {
        if (err) {
            console.error("Error deleting file:", err);
        } else {
            console.log(`the ${path.basename(filePath)} is deleted`);
        }
    });
}

// deleteFileAsync(filePath5);

//11. Write a function that creates a folder synchronously.

function createFolderSync(folderName) {
    if (!fs.existsSync(folderName)) {
        fs.mkdirSync(folderName);
        console.log("success");
        
    }
    else {
        console.log("folder already exists");
    }
}
// createFolderSync("newFolder");

//12. Create an event emitter that listens for a "start" event and logs a welcome message.

const emitter = new EventEmitter();
emitter.on("start",()=>{
    console.log("Welcome event triggered!");
    
})
emitter.emit("start");
//13. Emit a custom "login" event with a username parameter. 
emitter.on("login",(userName)=>{
    console.log(`user logged in : ${userName}`);
    
})
emitter.emit("login","mohamed esam");

//14. Read a file synchronously and log its contents.

function readFileSync(filePath){
    
        const content = fs.readFileSync(filePath, 'utf8');
        console.log(`the file content => "${content}"`);
    
}
// readFileSync("./notes.txt")

//15. Write asynchronously to a file.
function writeFile(filePath,data){
    fs.writeFile(filePath, data,()=>{
        console.log("File saved!")
    })
}
// writeFile("./async.txt","Async save")

//16. Check if a directory exists.
function checkDirEx(dirPath) {
    return fs.existsSync(dirPath);
}
// console.log(checkDirEx("./notes.txt"));

// 17. Write a function that returns the OS platform and CPU architecture. 

function osInfo() {
    return { Platform: os.platform(), Arch:os.arch()}
}
console.log(osInfo());