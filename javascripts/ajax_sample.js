let number = 0;
let data = [];

const button = document.getElementById('btn');
const titleArea = document.getElementById("title");
const contentArea = document.getElementById("content");
const videoArea = document.getElementById("video");

function getData(callback) {
  if (data.length > 0) {
    callback(data);
    return;
  }

  const request = new XMLHttpRequest();
  request.onreadystatechange = function() {
    if (request.readyState === 4) {
      if (request.status === 200) {
        data = request.response; 
        callback(data);
      } else {
        console.error("Failed to load data:", request.status);
      }
    }
  };

  request.open("GET", "ajax.json", true);
  request.responseType = "json";
  request.send();
}

function changeVideo() {
  getData(function(videos) {
    const video = videos[number];
    titleArea.textContent = video.title;
    contentArea.textContent = video.content;
    videoArea.setAttribute("src", video.url);
    number = (number + 1) % videos.length; 
  });
}

window.onload = function() {
  changeVideo(); 
  button.addEventListener("click", changeVideo);
};