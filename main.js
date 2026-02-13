const myEmptyDiv = document.querySelector ("#myEmptyDiv");
const heading = document.createElement('h2');
heading.innerHTML = "I asked a llama to make me a snack, but it couldn't because he didn't have thumbs";
heading.style.cursor='pointer';
heading.addEventListener('click', handleHeadingClick);
myEmptyDiv.appendChild(heading);


function handleHeadingClick(){
    //Show in the console that it was clicked
    console.log('Heading clicked');
    //change the color of the background and the text so that the text will appear on the dark background
    document.body.style.backgroundColor = "purple";
    heading.style.color = "white";
}