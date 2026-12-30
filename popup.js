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

    newBookmark.setAttribute("url", bookmark.url);
    newBookmark.setAttribute("bookmark-id", bookmark.id);

    bookmarkSection.appendChild(newBookmark);
}

function setControlAttribute(src, handler, parentDiv){
    const controlElement = document.createElement('img');
    controlElement.src = src;
    controlElement.addEventListener("click", handler);
    parentDiv.appendChild(controlElement);
}

function onPlay(event){
    const problemURL = event.target.parentNode.parentNode.getAttribute("url");
    window.open(problemURL, "_blank");
}

function onDelete(event){
    const bookmarkItem = event.target.parentNode.parentNode;
    const idToRemove = bookmarkItem.getAttribute("bookmark-id");
    bookmarkItem.remove();

    deleteItemFromStorage(idToRemove);
}   

function deleteItemFromStorage(idToRemove){
    chrome.storage.sync.get([AZ_PROBLEM_KEY], (data) => {
        const currentBookmarks = data[AZ_PROBLEM_KEY] || [];
        const updatedBookmarks = currentBookmarks.filter( (bookmark) => bookmark.id !== idToRemove);

        chrome.storage.sync.set({AZ_PROBLEM_KEY: updatedBookmarks});
    });
}