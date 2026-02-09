// script.js

// Function to handle button click events
let noClickCount = 0;

function selectOption(option) {
    if (option === 'yes') {
        document.getElementById('question').innerText = "YAYAY see you on the 14th ;)";
        displayCatHeart();
    } else if (option === 'no') {
        changeNoButtonText();
        growYesButton();
    }
}

let musicStarted = false;

function startMusicOnce() {
    if (musicStarted) return;
    musicStarted = true;

    const audio = document.getElementById("bg-music");
    if (!audio) return;

  audio.volume = 0.35; // 0.0 to 1.0
    audio.play().catch(() => {
    // If the browser blocks it for some reason, user can click again
    });
}


// Function to flash rainbow colors and then execute a callback function
function flashRainbowColors(callback) {
    var colors = ['#ff0000', '#ff7f00', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#9400d3'];
    var i = 0;
    var interval = setInterval(function() {
        document.body.style.backgroundColor = colors[i];
        i = (i + 1) % colors.length;
    }, 200); // Change color every 200 milliseconds
    setTimeout(function() {
        clearInterval(interval);
        document.body.style.backgroundColor = ''; // Reset background color
        if (callback) {
            callback();
        }
    }, 2000); // Flash colors for 2 seconds
}

// Function to display the cat.gif initially
function displayMocha() {
    startMusicOnce();
    // Get the container where the image will be displayed
    var imageContainer = document.getElementById('image-container');
    // Create a new Image element for the cat
    var mochaImage = new Image();
    // Set the source (file path) for the cat image
    mochaImage.src = 'mocha.gif'; // Assuming the cat image is named "cat.gif"
    // Set alternative text for the image (for accessibility)
    mochaImage.alt = 'Mocha';
    // When the cat image is fully loaded, add it to the image container
    mochaImage.onload = function() {
        imageContainer.appendChild(mochaImage);
    };
}

// Function to display the cat-heart.gif
function displayCatHeart() {
    // Clear existing content in the image container
    document.getElementById('image-container').innerHTML = '';
    // Get the container where the image will be displayed
    var imageContainer = document.getElementById('image-container');
    // Create a new Image element for the cat-heart
    var catHeartImage = new Image();
    // Set the source (file path) for the cat-heart image
    catHeartImage.src = 'catheart.gif'; // Assuming the cat-heart image is named "cat-heart.gif"
    // Set alternative text for the image (for accessibility)
    catHeartImage.alt = 'Cat Heart';
    // When the cat-heart image is fully loaded, add it to the image container
    catHeartImage.onload = function() {
        imageContainer.appendChild(catHeartImage);
        // Hide the options container
        document.getElementById('options').style.display = 'none';
    };
}

function changeNoButtonText() {
    const noButton = document.getElementById('no-button');
    const texts = [
        "Give me a second chance :(",

        "Are you sure?",
        "Really sure?",
        "You have to click YES btw",
        "Think again 😭",
        "Last chance!",
        "I lied, but please </3",
        ";-;",
        "cmon...",
        "think of everything we've been through",
        "i would treat you better than any other man",
        "im forcing you to say yes"

    ];

    noButton.innerText = texts[noClickCount % texts.length];
    noClickCount++;
}

function growYesButton() {
    const yesButton = document.getElementById('yes-button');
    const currentSize = parseFloat(
        window.getComputedStyle(yesButton).fontSize
    );
    yesButton.style.fontSize = currentSize * 1.3 + "px";
}

// Display the cat.gif initially
displayMocha();