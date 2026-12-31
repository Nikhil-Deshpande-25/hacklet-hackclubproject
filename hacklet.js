javascript:(function() {
  var old = document.getElementById('page-stats');
  var originalColor = document.body.style.backgroundColor;
  if (old) {
    old.remove();
    document.body.style.backgroundColor = old.dataset.original;
    return;
  }
  var text = getSelection().toString() || document.body.innerText;
  alert('Hello and welcome to this bookmarklet!');
  alert('I control you now!');
  alert('Just kidding! This is a harmless bookmarklet. I wont and cannot hack you.');
  alert('Anyway this bookmarklet will give you some information about the webpage you are currently on.');

  var title = document.title;
  var url = window.location.href;
  var links = document.querySelectorAll('a').length;
  var words = text.trim().split(/\s+/).length;
  var minutes = Math.ceil(words / 230);

  var list = text.toLowerCase().match(/[a-z']{4,}/g) || [];
  var counts = {};
  list.forEach(function(w) { counts[w] = (counts[w] || 0) + 1; });
  var top = Object.keys(counts)
    .sort(function(a, b) { return counts[b] - counts[a]; })
    .slice(0, 3)
    .join(', ');

  var box = document.createElement('div');
  box.id = 'page-stats';
  box.dataset.original = originalColor;
  box.style.cssText = 'position: fixed; top: 16px; right: 16px; background-color: white; color: black; padding: 15px 45px 15px 15px; border: 1px solid black; z-index: 9999; font-family: sans-serif; font-size: 14px; max-width: 300px; word-wrap: break-word; max-height: 90vh; overflow-y: auto;';
  box.innerHTML = words + ' words<br>' + '~' + minutes + ' minutes to read<br>' + links + ' links<br>' + 'Top words: ' + (top || 'none') + '<br>' + title + '<br>' + url;

  var closeButton = document.createElement('button');
  closeButton.textContent = 'Close';
  closeButton.style.cssText = 'position: absolute; top: 5px; right: 5px; background-color: red; color: white; border: none; padding: 5px; cursor: pointer;';
  closeButton.onclick = function() {
    box.remove();
    document.body.style.backgroundColor = originalColor;
  };


  var copy = document.createElement('button');
  copy.textContent = 'Copy stats';
  copy.style.cssText = 'display: block; margin-top: 8px; padding: 5px; cursor: pointer;';  
  copy.onclick = function() {
    var textToCopy = box.innerText;
    navigator.clipboard.writeText(title + ': ' + words + ' words, ~' + minutes + ' minutes to read.');
    copy.textContent = 'Copied!';
  };
  var hl = document.createElement('button');
  hl.textContent = 'Highlight links';
  hl.style.cssText = 'display: block; margin-top: 8px; padding: 5px; cursor: pointer;';
  hl.onclick = function() {
    document.querySelectorAll('a').forEach(function(link) {
      link.style.setProperty('background-color', 'yellow', 'important');
      link.style.setProperty('color', 'black', 'important');
    });
    hl.textContent = 'Highlighted ' +document.querySelectorAll('a').length + ' links!';
  };

  var theme = document.createElement('button');
  theme.textContent = 'Change theme';
  theme.style.cssText = 'display: block; margin-top: 8px; padding: 5px; cursor: pointer;';
  theme.onclick = function() {
    var colors = ['darkblue' , 'purple' ,'darkgreen', 'darkred', 'darkorange', 'indigo' , 'black'];
    document.body.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
  };
  var bigger = document.createElement('button');
  bigger.textContent = 'Bigger text';
  bigger.style.cssText = 'display: block; margin-top: 8px; padding: 5px; cursor: pointer;';
  var size = 100;
  bigger.onclick = function() {
    size += 10;
    document.body.style.fontSize = size + '%';
    bigger.textContent = 'Bigger text (' + size + '%)';
    smaller.textContent = 'Smaller text (' + size + '%)';
  };
  var smaller = document.createElement('button');
  smaller.textContent = 'Smaller text';
  smaller.style.cssText = 'display: block; margin-top: 8px; padding: 5px; cursor: pointer;';
  smaller.onclick = function() {
    if (size > 50) {
      size = size -10;
    }
    document.body.style.fontSize = size + '%';
    bigger.textContent = 'Bigger text (' + size + '%)';
    smaller.textContent = 'Smaller text (' + size + '%)';
  };
  // This is a bookmarklet that gives you information about the webpage you are currently on. It counts the number of words, links, and estimates reading time. It also allows you to highlight links, change the theme, and adjust text size.
  // This was created completly by a 13 year old for a prject on Hack Club. It is completely harmless and does not hack you in any way. It is just a fun project to learn about JavaScript and bookmarklets.
  box.appendChild(copy);
  box.appendChild(theme);
  box.appendChild(hl);
  box.appendChild(bigger);
  box.appendChild(smaller);
  box.appendChild(closeButton);
  document.body.appendChild(box);
  alert('The information box has been added to the page. You can close it by clicking the "Close" button.');
})();
