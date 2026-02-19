console.log('Hello!');

let photos = [
  'https://images.unsplash.com/photo-1770034285769-4a5a3f410346?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  'https://media.istockphoto.com/id/500363214/photo/old-medieval-hut.jpg?s=2048x2048&w=is&k=20&c=OipUmW0VzHin2UOaMFdNBwKn4AdOaDK1Cl5e9QzvLZk=',
  'https://media.istockphoto.com/id/498657864/photo/old-country-house-by-the-road.jpg?s=1024x1024&w=is&k=20&c=sCIAnDy3F3WAbBqAihz6n7gHbAj976SZrEcyg3rfR0E=',
];

let i = 0;
function slideImage(n) {
  i = i + n;

  if (i > photos.length - 1) {
    i = 0;
  }
  if (i < 0) {
    i = photos.length - 1;
  }
  console.log('image is printing');
  let image = document.getElementById('myImage');
  image.src = photos[i];
  image.style.border = '1px solid red';
}
