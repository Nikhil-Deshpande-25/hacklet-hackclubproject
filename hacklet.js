javascript:(function () {
  var existing = document.getElementById('page-stats');
  if (existing) {
    if (existing.cleanup) { existing.cleanup(); } else { existing.remove(); }
    return;
  }

  var body = document.body;
  var originalBg = body.style.backgroundColor;
  var originalFont = body.style.fontSize;
  var changedLinks = [];
  var size = 100;

  var text = window.getSelection().toString().trim() || body.innerText || '';

  alert('Hello and welcome to this bookmarklet!');
  alert('I control you now!');
  alert('Just kidding! This is a harmless bookmarklet. I won\'t and can\'t hack you.');
  alert('This bookmarklet will give you some information about the webpage you are on.');

  var title = document.title;
  var url = window.location.href;
  var linkCount = document.querySelectorAll('a').length;
  var trimmed = text.trim();
  var words = trimmed ? trimmed.split(/\s+/).length : 0;
  var minutes = words ? Math.ceil(words / 230) : 0;

  var list = trimmed.toLowerCase().match(/[a-z']{4,}/g) || [];
  var counts = {};
  list.forEach(function (w) { counts[w] = (counts[w] || 0) + 1; });
  var top = Object.keys(counts)
    .sort(function (a, b) { return counts[b] - counts[a]; })
    .slice(0, 3)
    .join(', ');

  var box = document.createElement('div');
  box.id = 'page-stats';
  box.style.cssText = 'position:fixed;top:16px;right:16px;background-color:white;color:black;padding:15px 45px 15px 15px;border:1px solid black;z-index:2147483647;font-family:sans-serif;font-size:14px;line-height:1.4;max-width:300px;word-wrap:break-word;max-height:90vh;overflow-y:auto;text-align:left;';

  function addLine(content) {
    var div = document.createElement('div');
    div.textContent = content;
    box.appendChild(div);
  }

  function makeButton(label, onclick) {
    var b = document.createElement('button');
    b.textContent = label;
    b.style.cssText = 'display:block;margin-top:8px;padding:5px;cursor:pointer;color:black;background:#eee;border:1px solid #999;font-size:13px;';
    b.onclick = onclick;
    return b;
  }

  function cleanup() {
    box.remove();
    body.style.backgroundColor = originalBg;
    body.style.fontSize = originalFont;
    changedLinks.forEach(function (item) { item.el.style.cssText = item.css; });
    changedLinks = [];
  }
  box.cleanup = cleanup;

  addLine(words + ' words');
  addLine('~' + minutes + ' minute' + (minutes === 1 ? '' : 's') + ' to read');
  addLine(linkCount + ' links');
  addLine('Top words: ' + (top || 'none'));
  addLine(title);
  addLine(url);

  var closeButton = document.createElement('button');
  closeButton.textContent = 'Close';
  closeButton.style.cssText = 'position:absolute;top:5px;right:5px;background-color:red;color:white;border:none;padding:5px;cursor:pointer;';
  closeButton.onclick = cleanup;

  var copy = makeButton('Copy stats', function () {
    var summary = title + ': ' + words + ' words, ~' + minutes + ' minutes to read.';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(summary).then(
        function () { copy.textContent = 'Copied!'; },
        function () { copy.textContent = 'Copy failed'; }
      );
    } else {
      copy.textContent = 'Copy not supported';
    }
  });

  var hl = makeButton('Highlight links', function () {
    var links = document.querySelectorAll('a');
    links.forEach(function (link) {
      if (!changedLinks.some(function (c) { return c.el === link; })) {
        changedLinks.push({ el: link, css: link.style.cssText });
      }
      link.style.setProperty('background-color', 'yellow', 'important');
      link.style.setProperty('color', 'black', 'important');
    });
    hl.textContent = 'Highlighted ' + links.length + ' links!';
  });

  var theme = makeButton('Change theme', function () {
    var colors = ['darkblue', 'purple', 'darkgreen', 'darkred', 'darkorange', 'indigo', 'black'];
    body.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
  });

  var bigger = makeButton('Bigger text', function () {
    size += 10;
    applySize();
  });
  var smaller = makeButton('Smaller text', function () {
    if (size > 50) { size -= 10; }
    applySize();
  });

  function applySize() {
    body.style.fontSize = size + '%';
    bigger.textContent = 'Bigger text (' + size + '%)';
    smaller.textContent = 'Smaller text (' + size + '%)';
  }
  // This is a bookmarklet that gives you information about the webpage you are currently on. It counts the number of words, links, and estimates reading time. It also allows you to highlight links, change the theme, and adjust text size.
  // This was created completly by a 13 year old for a prject on Hack Club. It is completely harmless and does not hack you in any way. It is just a fun project to learn about JavaScript and bookmarklets.
  box.appendChild(copy);
  box.appendChild(theme);
  box.appendChild(hl);
  box.appendChild(bigger);
  box.appendChild(smaller);
  box.appendChild(closeButton);
  body.appendChild(box);

  alert('The information box has been added to the page. Click "Close" to remove it.');
})();