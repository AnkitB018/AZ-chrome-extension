const AZ_PROBLEM_KEY = "AZ_PROBLEM_KEY";

const bookmarkSection = document.getElementById("bookmarks");

const assetsURLMAP = {
    "play": chrome.runtime.getURL("assets/play.png"),
    "delete": chrome.runtime.getURL("assets/delete.png")
};


document.addEventListener("DOMContentLoaded", () => {
    chrome.storage.sync.get([AZ_PROBLEM_KEY], (data)=> {
        const currentBookmarks = data[AZ_PROBLEM_KEY] || [];
        viewBookMarks(currentBookmarks);
    });
});


function viewBookMarks(bookmarks){
    bookmarkSection.innerHTML = "";

    if(bookmarks.length === 0){
        bookmarkSection.innerHTML = "<i>No Bookmarks to show</i>"
        return;
    }

    bookmarks.forEach(bookmark => addNewBookmark(bookmark));

}

function addNewBookmark(bookmark){
    const newBookmark = document.createElement('div');
    const bookmarkTitle = document.createElement('div');
    const bookmarkControls = document.createElement('div');

    bookmarkTitle.textContent = bookmark.name;

    setControlAttribute(assetsURLMAP["play"], onPlay, bookmarkControls);
    setControlAttribute(assetsURLMAP["delete"], onDelete, bookmarkControls);

    bookmarkTitle.classList.add("bookmark-title");
    bookmarkControls.classList.add("bookmark-controls");
    newBookmark.classList.add("bookmark");
    newBookmark.append(bookmarkTitle);
    newBookmark.append(bookmarkControls);

    bookmarkSection.appendChild(newBookmark);
}

function setControlAttribute(src, handler, parentDiv){
    const controlElement = document.createElement('img');
    controlElement.src = src;
    controlElement.addEventListener("click", handler);
    parentDiv.appendChild(controlElement);
}

function onPlay(){

}

function onDelete(){

}