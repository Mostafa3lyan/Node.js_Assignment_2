const path = require("node:path");

// 1
function getMyPath() {
    console.log({
        File: __filename,
        Dir: __dirname
    });
}

getMyPath();

// 2


function getFileName(filePath) {
    return path.basename(filePath);
}

console.log(getFileName(__filename));


// 3

function buildPath(obj) {
    return path.format(obj);
}

console.log(buildPath(path.parse(__filename)));

// 4

function getExt(filePath) {
    return path.extname(filePath);
}
console.log(getExt(__filename));

// 5

function getParse(filePath) {
    const parsed = path.parse(filePath);
    return { Name: parsed.name, Ext: parsed.ext };
}

console.log(getParse(__filename));

// 6

function isAbsolutePath(filePath) {
    return path.isAbsolute(filePath);
}

console.log(isAbsolutePath(__dirname));

// 7

function joinPath(...paths) {
    return path.join(...paths)
};

console.log(joinPath("src", "components", "App.js"));


// 8

function resolvePath(...paths) {
    return path.resolve(...paths);
}

console.log(resolvePath("./index.js"));


// 9


console.log(joinPath("/folder1", "folder2/file.txt"));


// 10

const fs = require("fs");

function deleteFile(filePath) {
    fs.unlink(filePath, (err) => {
        if (err) return console.log(err.message);
        console.log(`${path.basename(filePath)} is deleted.`);
    });
}

// deleteFile("./file.txt");


// 11

function createFolderSync(dir) {
    fs.mkdirSync(dir, { recursive: true });
    console.log("Success");
}

// createFolderSync("./Folder");


// 12

const EventEmitter = require("events");
const emitter = new EventEmitter();

emitter.on("start", () => {
    console.log("Welcome event triggered!");
});

emitter.emit("start");


// 13

const emitter2 = new EventEmitter();

emitter2.on("login", (username) => {
    console.log(`User logged in: ${username}`);
});

emitter2.emit("login", "Ahmed");


// 14

function readSync(filePath) {
    const data = fs.readFileSync(filePath, "utf8");
    console.log("the file content =>", data);
}

readSync("./notes.txt");

// 15

function writeAsync(filepath, content) {
    fs.writeFile(filepath, content, (err) => {
        if (err) return console.log(err);
        console.log("File saved asynchronously");
    });
}

writeAsync("./async.txt", "Async save");

// 16

function dirExists(dir) {
    return fs.existsSync(dir);
}

console.log(dirExists("./notes.txt"));


// 17

const os = require("os");

function getOSInfo() {
    return {
        Platform: os.platform(),
        Arch: os.arch()
    };
}

console.log(getOSInfo());
