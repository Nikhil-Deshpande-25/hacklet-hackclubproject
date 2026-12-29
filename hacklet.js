javascript:(function() {
  alert('Hello and welcome to this bookmarklet!');
  document.body.style.backgroundColor = 'darkblue';
  alert('The background color has been changed to dark blue.');
  alert('I control you now!');
  alert('Just kidding! This is a harmless bookmarklet. I wont and cannot hack you.');
  alert('Anyway this bookmarklet will give you some information about the webpage you are currently on.');

  var title = document.title;
  var url = window.location.href;
  var links = document.querySelectorAll('a').length;
  var words = document.body.innerText.split(/\s+/).length;
  var minutes = Math.ceil(words / 230);

  var box = document.createElement('div');
  box.style.cssText = 'position: fixed; top: 16px; right: 16px; background-color: white; color: black; padding: 15px 45px 15px 15px; border: 1px solid black; z-index: 9999; font-family: sans-serif; max-width: 300px; word-wrap: break-word;';
  box.innerHTML = words + ' words<br>' + '~' + minutes + ' minutes to read<br>' + links + ' links<br>' + title + '<br>' + url;

  var closeButton = document.createElement('button');
  closeButton.textContent = 'Close';
  closeButton.style.cssText = 'position: absolute; top: 5px; right: 5px; background-color: red; color: white; border: none; padding: 5px; cursor: pointer;';
  closeButton.onclick = function() {
    box.remove();
  };

  box.appendChild(closeButton);
  document.body.appendChild(box);
  alert('The information box has been added to the page. You can close it by clicking the "Close" button.');
})();

