const bookmarkImg = chrome.runtime.getURL("assets/bookmark.png");

window.addEventListener("load", addBookmarkButton);

function addBookmarkButton(){
    const bookmarkButton = document.createElement('img');
    bookmarkButton.src = bookmarkImg;
    bookmarkButton.alt = 'Bookmark Problem';
    bookmarkButton.style.cursor = 'pointer';
    bookmarkButton.style.marginLeft = '10px'; // Adjust positioning
    bookmarkButton.style.height = '20px';
    bookmarkButton.style.width = '20px';

    const problemTitleElement = document.querySelector(".font-rubik.text-fg-grey-primary.text-xl.leading-\\[130\\%\\].font-bold");

    if(problemTitleElement){
        console.log("Target element found");
        problemTitleElement.parentNode.insertAdjacentElement("afterend", bookmarkButton);
    }
    

}
