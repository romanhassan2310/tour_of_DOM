console.log('third js');

// et the parent
const thirdList = document.getElementById('third-list');

// create the child

const li = document.createElement('li');
li.innerText = 'Something new to add';

thirdList.appendChild(li);
