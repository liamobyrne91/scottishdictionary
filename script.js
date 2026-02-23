document.addEventListener('DOMContentLoaded', () => {
  const scottish = document.querySelector('#scottish');
  const english = document.querySelector('#english');
  fetch('words.json')
    .then((response) => response.json())
    .then((words) => {
      words = words.sort((a, b) => {
        if (a.scottish < b.scottish) {
          return -1;
        }
      });
      words.forEach((word) => {
        const option = document.createElement('option');
        option.value = word.scottish;
        option.textContent = word.scottish;
        scottish.appendChild(option);
      });
      scottish.addEventListener('change', () => {
        for (let i = 0; i < words.length; i++) {
          let obj = words[i];
          if (scottish.value === obj.scottish) {
            english.textContent = `English: ${obj.english}`;
          } else if (scottish.value === '') {
            english.textContent = ``;
          }
        }
      });
    })
    .catch((error) => console.error('Error loading JSON file', error));
});
