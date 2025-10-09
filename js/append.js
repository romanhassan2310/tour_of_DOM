// console.log('append file connected');

// 1. parent node
const mainContainer = document.getElementById('main-container');
// console.log(mainContainer);


// 2. create child node
const placesSection = document.createElement('section');

// create h1
const h1 = document.createElement('h1');
h1.innerText = 'Places I want to visit';
placesSection.appendChild(h1);

const ul = document.createElement('ul');
const li1 = document.createElement('li');
li1.innerText = 'Bandorbon';
ul.appendChild(li1)
const li2 = document.createElement('li');
li2.innerText = 'Coxs Bazar';
ul.appendChild(li2);
const li3 = document.createElement('li');
li3.innerText ='Sajek';
ul.appendChild(li3);
const li4 = document.createElement('li');
li4.innerText = 'Sreemongol';
ul.appendChild(li4);
placesSection.appendChild(ul);




// 3. append placesSection to mainContainer
mainContainer.appendChild(placesSection);



// Easier to create HTML 
const bookSection = document.createElement('section');

bookSection.innerHTML = `
<h1>Books I need to read</h1>
<ul>
<li> Programming C++</li>
<li> JavaScript</li>
<li> Visual Programming</li>
<li> Data Science</li>
</ul>
`
mainContainer.appendChild(bookSection);