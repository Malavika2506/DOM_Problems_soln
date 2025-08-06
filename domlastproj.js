//Access the parent Div element
const parentDiv = document.getElementById("parent");

//Access the addButton and removeButton elements
const addButton = document.getElementById("addButton");
const removeButton = document.getElementById("removeButton");

//Even Listerner for addButton
    addButton.addEventListener("click", function(){
    //create a new element
    const newElement = document.createElement("p");
    newElement.textContent = "This is a dynamically created paragraph";

    //Append the new element as a child to the parent
    parentDiv.appendChild(newElement);
});

//Even Listerner for removeButton
    removeButton.addEventListener("click", function(){
    //get the first child element of the parent
    const firstChild = parentDiv.firstElementChild;

    //remove the first child element from the parent
    parentDiv.removeChild(firstChild);
    });

//Set Attribute using setAttribute()
const myParagraph = document.getElementById("myParagraph");
myParagraph.setAttribute("title","This is a paragraph with a title");

//get attribute using getAttribute()
const titleAttribute =myParagraph.getAttribute("title");

//set innerHTML to change the content of an element
const headingElement = document.querySelector(".heading");
headingElement.innerHTML = "Welcome to <em> My Websie</em>!";
