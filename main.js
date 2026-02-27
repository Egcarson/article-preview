/**
 * TODO
 * Make the social media share links appear when they click the share icon
 */
const shareBox = document.querySelector(".share-box");
const shareButton = document.getElementById("share-button");

let timeoutId = null;

const handleShareButton = () => {
  const isHidden = shareBox.classList.contains("hide-share-box");

  if (isHidden) {
    shareBox.classList.remove("hide-share-box");
    shareButton.classList.add("active");

    timeoutId = setTimeout(() => {
      shareBox.classList.add("hide-share-box");
      shareButton.classList.remove("active");
      timeoutId = null;
    }, 8000);
  } else {
    shareBox.classList.add("hide-share-box");
    shareButton.classList.remove("active");

    //   reset timeout
    clearTimeout(timeoutId);
    timeoutId = null;
  }
};

shareButton.addEventListener("click", handleShareButton);
