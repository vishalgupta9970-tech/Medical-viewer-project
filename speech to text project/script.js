let recognition;
const startBtn = document.getElementById("startBtn");
const notesBox = document.getElementById("notes");

if ('webkitSpeechRecognition' in window) {
  recognition = new webkitSpeechRecognition();
  recognition.continuous = true;
  recognition.lang = 'en-US';

  recognition.onresult = function(event) {
    let transcript = '';
    for (let i = event.resultIndex; i < event.results.length; ++i) {
      transcript += event.results[i][0].transcript;
    }
    notesBox.value += transcript;
  };

  recognition.onerror = function(event) {
    alert("Error occurred in recognition: " + event.error);
  };

  recognition.onend = function() {
    console.log("Speech recognition service disconnected");
  };
} else {
  alert("Sorry, your browser doesn't support speech recognition.");
}

startBtn.addEventListener("click", () => {
  if (recognition) recognition.start();
});
