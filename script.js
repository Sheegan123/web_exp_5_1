// Change welcome message
function changeWelcome() {
    document.getElementById("welcome").innerHTML =
        "🌟 Let's Learn Something New Today!";
}

// Toggle theme
function toggleTheme() {
    document.body.classList.toggle("dark");
}

// Select subject
function selectSubject(subjectName) {
    document.getElementById("selected").innerHTML =
        "📚 You selected: <strong>" + subjectName + "</strong>";
}

// Mouse events
function subjectOver(subject) {
    subject.style.transform = "scale(1.05)";
}

function subjectOut(subject) {
    subject.style.transform = "scale(1)";
}

// Form submit event
document.getElementById("learningForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    var name = document.getElementById("name").value;
    var subject = document.getElementById("subject").value;

    document.getElementById("message").innerHTML =
        "🎉 Welcome " + name +
        "! You joined " + subject + " learning.";
});

// Change event
document.getElementById("subject")
.addEventListener("change", function() {

    document.getElementById("selected").innerHTML =
        "📖 Subject changed to: " + this.value;
});

// Keyboard event
document.addEventListener("keydown", function(event) {

    document.getElementById("key").innerHTML =
        "⌨ You pressed: <strong>" + event.key + "</strong>";
});

// Double-click event
document.getElementById("welcome")
.addEventListener("dblclick", function() {

    this.innerHTML = "🎉 DOUBLE CLICK DETECTED! KEEP LEARNING!";
});

// Page load event
window.addEventListener("load", function() {
    console.log("Kids Learning Website loaded successfully!");
});