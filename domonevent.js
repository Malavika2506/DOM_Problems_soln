//Create a button that changes the page background color when clicked
document.getElementById('changeColour').addEventListener('click', function() {
  document.body.style.backgroundColor = 'lightblue';
});

//Add a button that hides/shows a paragraph when clicked.
document.getElementById('hidePara').addEventListener('click', function() {
document.getElementById('paragraph').style.display = (paragraph.style.display === 'none') ? 'block' : 'none';
});

//Make a list of items. When an item is clicked, highlight only that one
const list = document.getElementById('listitems');
list.addEventListener('click', function (highlight) {
  // Check if the clicked element is an <li>
  if (highlight.target.tagName === 'LI') {
    // Remove background from all items
    Array.from(list.children).forEach(item => {
      item.style.backgroundColor = '';
    });

    highlight.target.style.backgroundColor = 'yellow';
  }
});

//Create a form with two inputs and a button. On click, show their sum in a <p> tag.
function getAdd() {
  const num1 = Number(document.getElementById("val1").value);
  const num2 = Number(document.getElementById("val2").value);
  const add = num1 + num2;

  const resultPara = document.getElementById("result");
  resultPara.innerHTML = "Addition: " + add;
}

//Create an input and a button. On button click, add the input value as a list item in a <ul>.
document.getElementById('addCourse').addEventListener('click', function () {
  const input = document.getElementById('newCourse');
  const courseName = input.value.trim();

  if (courseName !== '') {
    const newItem = document.createElement('li');
    newItem.textContent = courseName;
    document.getElementById('listitems').appendChild(newItem);
    input.value = ''; // Clear input after adding
  } else {
    alert('Please enter a course name.');
  }
});

//Create two buttons: "Increase" and "Decrease" a number displayed in a <p>.
let count = 0;

document.getElementById('increaseBtn').addEventListener('click', function () {
  count++;
  document.getElementById('counter').textContent = count;
});

document.getElementById('decreaseBtn').addEventListener('click', function () {
  count--;
  document.getElementById('counter').textContent = count;
});


//Add a button that toggles text color of a paragraph between red and black.
document.getElementById('toggleColorBtn').addEventListener('click', function () {
  const para = document.getElementById('paragraph');
  const currentColor = para.style.color;

  para.style.color = (currentColor === 'red') ? 'black' : 'red';
});

//Add a paragraph and two buttons: "Uppercase" and "Lowercase" the text.
document.getElementById('UpperCase').addEventListener('click', function () {
  const para = document.getElementById('paragraph');
  para.textContent = para.textContent.toUpperCase();
});

document.getElementById('LowerCase').addEventListener('click', function () {
  const para = document.getElementById('paragraph');
  para.textContent = para.textContent.toLowerCase();
});

//On clicking a list item (<li>), alert its parent <ul>'s ID.4
const lists = document.getElementById('listitems');
lists.addEventListener('click', function (event) {
  if (event.target.tagName === 'LI') {
    // Highlight clicked item
    Array.from(lists.children).forEach(item => {
      item.style.backgroundColor = '';
    });
    event.target.style.backgroundColor = 'yellow';

    // Alert parent <ul>'s ID
    alert(event.target.parentElement.id);
  }
});

//Create a to-do list. Add items with a delete button for each

document.addEventListener('DOMContentLoaded', () => {
    const addtask = document.getElementById('addtask');
    const addtaskbtn = document.getElementById('addtaskbtn');
    const ListTask = document.getElementById('ListTask'); // Corrected ID

    addtaskbtn.addEventListener('click', (e) => {
        e.preventDefault(); // Prevent form submission

        const taskText = addtask.value.trim();

        if (taskText !== '') {
            const listItem = document.createElement('li');
            listItem.innerHTML = `
                <span>${taskText}</span>
                <button class="delete-btn">Delete</button>
            `;
            ListTask.appendChild(listItem);
            addtask.value = '';

            listItem.querySelector('span').addEventListener('click', () => {
                listItem.classList.toggle('completed');
            });

            listItem.querySelector('.delete-btn').addEventListener('click', () => {
                ListTask.removeChild(listItem);
            });
        } else {
            alert('Please enter a task!');
        }
    });
});

// Create a textarea. Show remaining characters live (Max: 100 chars).
document.addEventListener('DOMContentLoaded', () => {
    const textarea = document.getElementById('message');
    const charCount = document.getElementById('charCount');
    const maxLength = textarea.getAttribute('maxlength');

    textarea.addEventListener('input', () => {
        const remaining = maxLength - textarea.value.length;
        charCount.textContent = remaining;
    });
});


//Add a form with name & email. On submit, alert if empty; else show "Welcome, Name!"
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
  
//Add a paragraph and two buttons to increase/decrease its font size
  let fontSize = 16; // starting font size

  document.getElementById('SizeInc').addEventListener('click', function () {
    fontSize += 2;
    document.getElementById('paragraph').style.fontSize = fontSize + 'px';
  });

  document.getElementById('SizeDec').addEventListener('click', function () {
    fontSize -= 2;
    document.getElementById('paragraph').style.fontSize = fontSize + 'px';
  });


//Create two paragraphs and a button to swap their text content

  document.getElementById('swapContent').addEventListener('click',function(){
    const firstPara = document.getElementById('newpara');
    const secondPara = document.getElementById('newpara2');

    const temp = firstPara.textContent;
    firstPara.textContent=secondPara.textContent;
    secondPara.textContent=temp;

  });

  //Add a color picker. When color is selected, change a box's background color.

  document.getElementById('colorPicker').addEventListener('input', function () {
    const selectedColor = this.value;
    document.getElementById('colorBox').style.backgroundColor = selectedColor;
  });


  //Display current time in HH:MM:SS format. Update every second
function updateClock() {
    const now = new Date(); // Get the current date and time
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    // Add leading zeros for single-digit numbers
    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    // Format the time string
    const timeString = `${hours}:${minutes}:${seconds}`;

    // Update the HTML element
    document.getElementById("clockDisplay").innerHTML = timeString;
}

// Call updateClock initially to display the time immediately
updateClock();

// Update the clock every second
setInterval(updateClock, 1000);

//Add 3 thumbnail images. On hover, show a larger image beside them

document.addEventListener('DOMContentLoaded', () => {
const thumbnails = document.querySelectorAll('.thumbnail');
const largeImage = document.getElementById('largeImage');

thumbnails.forEach(thumb => {
  thumb.addEventListener('mouseover', () => {
    const largeSrc = thumb.getAttribute('data-large');
    largeImage.src = largeSrc;
  });

  thumb.addEventListener('mouseout', () => {
    largeImage.src = ''; // Optional: clears the image
  });
});

});


// Create a paragraph and a search input. Highlight searched word in the paragraph.

document.addEventListener('DOMContentLoaded', () => {
  const searchPara = document.getElementById('paraSearch');
  const InpSearch = document.getElementById('searchInput');
  const searchBtn = document.getElementById('SearchWord');

    searchBtn.addEventListener('click', () => {
      const searchTerm = InpSearch.value.trim();
      const originalText = searchPara.textContent;

    if (searchBtn) {
    searchBtn.addEventListener('click', () => {
    searchPara.innerHTML = originalText;
    return;
  });
}

      const regex = new RegExp(`(${searchTerm})`, 'gi');
      const highlightedText = originalText.replace(regex, '<mark>$1</mark>');
      searchPara.innerHTML = highlightedText;
    });



});