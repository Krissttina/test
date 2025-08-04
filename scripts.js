document.addEventListener('DOMContentLoaded', () => {
  const fileList = document.getElementById('file-list');

  fetch('/files')
    .then(res => res.json())
    .then(files => {
      fileList.innerHTML = '';
      files.forEach(file => {
        const li = document.createElement('li');

        const link = document.createElement('a');
        link.href = `/uploads/${file}`;
        link.textContent = file;
        link.target = '_blank';

        const form = document.createElement('form');
        form.method = 'POST';
        form.action = '/delete';

        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = 'filename';
        input.value = file;

        const button = document.createElement('button');
        button.type = 'submit';
        button.textContent = 'Delete';

        form.appendChild(input);
        form.appendChild(button);

        li.appendChild(link);
        li.appendChild(document.createTextNode(' '));
        li.appendChild(form);

        fileList.appendChild(li);
      });
    });
});