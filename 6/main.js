  const title = document.getElementById('title');
  title.style.color = 'red';
  title.textContent = 'Привет, мир!';

  const ul = document.getElementById('list');
  const li = document.createElement('li');
  li.textContent = 'Купить хлеб';
  ul.appendChild(li);

  const toggleBtn = document.getElementById('toggleBtn');
  const text = document.getElementById('text');

  toggleBtn.addEventListener('click', () => {
    if (text.style.display === 'none') {
      text.style.display = 'block';
    } else {
      text.style.display = 'none';
    }
  });

  const clickBtn = document.getElementById('clickBtn');
  const count = document.getElementById('count');

  let i = 0;

  clickBtn.addEventListener('click', () => {
    i++;
    count.textContent = i;
  });

  const img = document.getElementById('image');
  const changeImg = document.getElementById('changeImg');

  changeImg.addEventListener('click', () => {
    img.src = 'https://via.placeholder.com/';
  });