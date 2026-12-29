const bookmarkImg = chrome.runtime.getURL("assets/bookmark.png");

const AZ_PROBLEM_KEY = "AZ_PROBLEM_KEY";


const observer = new MutationObserver( () => {
    addBookmarkButton();
});

observer.observe(document.body, {childList: true, subtree: true});


function onProblemPage(){
    return window.location.pathname.startsWith("/problems/");
}

function addBookmarkButton(){
    console.log("Triggering");
    if(!onProblemPage() || document.getElementById("bookmark-button-id")){
        return;
    }

    const bookmarkButton = document.createElement('img');
    bookmarkButton.src = bookmarkImg;
    bookmarkButton.alt = 'Bookmark Problem';
    bookmarkButton.id = 'bookmark-button-id';
    bookmarkButton.style.cursor = 'pointer';
    bookmarkButton.style.marginLeft = '10px'; // Adjust positioning
    bookmarkButton.style.height = '20px';
    bookmarkButton.style.width = '20px';

    const problemTitleElement = document.querySelector(".font-rubik.text-fg-grey-primary.text-xl.leading-\\[130\\%\\].font-bold");

    if(problemTitleElement){
        console.log("Target element found");
        problemTitleElement.parentNode.insertAdjacentElement("afterend", bookmarkButton);
        bookmarkButton.addEventListener("click", addNewBookmarkHandler);
    }
    

}

async function addNewBookmarkHandler(){
    const currentBookmarks= await getCurrentBookmarks();

    const problemURL = window.location.href;
    const uniqueId = extractID(problemURL);

    

    if(currentBookmarks.some(bookmark => bookmark.id === uniqueId)){
        return;
    }

    const problemName = document.getElementsByClassName("font-rubik text-fg-grey-primary text-xl leading-[130%] font-bold")[0].innerText;

    if(!uniqueId || !problemName){
        return; 
    }
    const bookmarkObj = {
        id: uniqueId,
        name: problemName,
        url: problemURL
    }

    const updatedBookmarks = [...currentBookmarks, bookmarkObj];

    chrome.storage.sync.set({AZ_PROBLEM_KEY: updatedBookmarks}, () => {
        console.log("Updated the bookmarks to: ", updatedBookmarks);
    });

}

function extractID(urlstring){
    const url = new URL(urlstring);

    const problemName = url.pathname
        .split('/')
        .pop()
        .replace(/-\d+$/, '');

    return problemName;
}

function getCurrentBookmarks(){
    return new Promise((resolve, reject) => {
        
        chrome.storage.sync.get([AZ_PROBLEM_KEY], (results) => {
            resolve(results[AZ_PROBLEM_KEY] || []);
        });

    });
    
}