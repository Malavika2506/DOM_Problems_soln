// Create a button. When it's clicked, change the text inside a paragraph.

const para = document.getElementById("paragraph");
const changeCont = document.getElementById("changeContent");

changeCont.addEventListener("click", function () {
  para.textContent =
    "Join Cyber Square Professional and unlock your potential with global opportunities, real-time projects, and expert mentorship.";
});

// On button click, change the color of a heading to red.
const headText = document.getElementById("headText");
const changeheadColor = document.getElementById("changeheadColor");

changeheadColor.addEventListener("click", function () {
  headText.style.color = "red";
});

//Create a toggle button that hides or shows a paragraph when clicked.

document.getElementById("hidePara").addEventListener("click", function () {
  document.getElementById("paragraph").style.display =
    paragraph.style.display === "none" ? "block" : "none";
});

//Create a text input. As the user types, display the current value in a <span> below it.
const input = document.getElementById("userInput");
const output = document.getElementById("liveOutput");

input.addEventListener("input", function () {
  output.textContent = input.value;
});

// Create an input box and a button. On clicking the button, add the input value as a new <li> in a list

document.getElementById("addItem").addEventListener("click", function () {
  const input = document.getElementById("inputItem");
  const courseName = input.value.trim();

  if (courseName !== "") {
    const newItem = document.createElement("li");
    newItem.textContent = courseName;
    document.getElementById("listitems").appendChild(newItem);
    input.value = ""; // Clear input after adding
  } else {
    alert("Please enter a course name.");
  }
});

// Add a button that removes the last item from a <ul> when clicked.

const removeElement = document.getElementById('remLastItem');

removeElement.addEventListener('click', () => {
  const ul = document.querySelector('ul'); // Select the <ul> element
  const lastItem = ul.lastElementChild;    // Get the last <li> element

  if (lastItem) {
    ul.removeChild(lastItem);              // Remove it if it exists
  }
});

// Click a button to change the image shown on the page to a different one.

const changeImg = document.getElementById('changeImg');
const CurrentImg = document.getElementById('CurrentImg');

changeImg.addEventListener('click', () =>{
  CurrentImg.src = "flower2.png";
})


//Show how many times a button has been clicked using a counter displayed on the page.
let count = 0;
    const Countbtn = document.getElementById('clickButton');
    const counterDisplay = document.getElementById('counter');

    Countbtn.addEventListener('click', () => {
      count++;
      counterDisplay.textContent = `Clicked ${count} times`;
    });

  //Add buttons with color names. When one is clicked, the background color of the page changes to that color.
document.getElementById('changeColour').addEventListener('click', function() {
  document.body.style.backgroundColor = 'pink';
});

//Clicking a button disables it and changes its text to "Submitted".
    const Subbutton = document.getElementById('submitButton');

    Subbutton.addEventListener('click', () => {
      Subbutton.textContent = 'Submitted';
      Subbutton.disabled = true;
    });


//Create a box. When the user hovers over it, change its background color.
document.addEventListener('DOMContentLoaded', () => {

 const box = document.getElementById('box');

    box.addEventListener('mouseover', () => {
      box.style.backgroundColor = '#e74c3c';
    });

    box.addEventListener('mouseout', () => {
      box.style.backgroundColor = '#bfd11bff';
    });
});

//Each time you click a button, create and add a new paragraph with some text to the page.
const btnaddpara = document.getElementById('btnaddpara');
const ParaAdded = document.getElementById('ParaAdded');

btnaddpara.addEventListener('click',() => {
  const newpara = document.createElement('p');
  newpara.textContent="Hi all";
  ParaAdded.appendChild(newpara);
});


//Create a form with a text input. When submitted, check if the input is empty. If it is, show an alert.
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('userForm');
    const nameInput = document.getElementById('nameInput');
    const emailInput = document.getElementById('emailInput');

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();

        if (name === '' || email === '') {
            alert('Please fill in both name and email!');
        } else {
            alert(`Welcome, ${name}!`);
        }
    });
});

// If a checkbox is checked, show a message. If unchecked, hide the message.

const checkbox = document.getElementById('toggleCheckbox');
const message = document.getElementById('message');

checkbox.addEventListener('change', () => {
message.style.display = checkbox.checked ? 'block' : 'none';
    });

// Log each key pressed by the user inside an input field to the console.
    const inputField = document.getElementById('myInput');

    // Add event listener for 'keydown' event
    inputField.addEventListener('keydown', function(event) {
      console.log('Key pressed:', event.key); // Log the key to the console
    });

//Display how many characters a user has typed in a textarea in real time.

    const charCount = document.getElementById('charCount');
    const countDisplay = document.getElementById('count');

    charCount.addEventListener('input', function () {
      countDisplay.textContent = charCount.value.length;
    });

//Use buttons like “Small”, “Medium”, “Large” to change the font size of a paragraph.
const parasize = document.getElementById('parasize');
let fontSize = 16;
  document.getElementById('fontsmall').addEventListener('click', function () {
  parasize.style.fontSize = '10px';

  });
  document.getElementById('fontMedium').addEventListener('click', function () {
  parasize.style.fontSize = '15px';

  });
  document.getElementById('fontLarge').addEventListener('click', function () {
  parasize.style.fontSize = '24px';

  });
  

  // Create a toggle button that switches the page between light and dark modes by changing the body class.
    const modeChanger = document.getElementById('Modechanger');
    modeChanger.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    });

// Create a button that appears after scrolling down, and scrolls the page to the top when clicked.