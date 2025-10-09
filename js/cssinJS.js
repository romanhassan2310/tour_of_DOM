// console.log('file connected');
// const section = document.getElementsByTagName('section');
const sections = document.querySelectorAll('section');
// console.log(section);
// for(const section of sections)
{
    // console.log(section);
    // section.style.backgroundColor = 'lightblue';
    // section.style.border = '3px solid yellow';
    // section.style.marginBottom = '10px';
    // section.style.borderRadius = '10px';
    // section.style.padding = '10px';
}

for(const section of sections){
    section.classList.add('section-card');
}