
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(function(response) {
        return response.json();
      })
      .then(function(posts) {
        document.getElementById('status').textContent = '';
        var list = document.getElementById('list');

        posts.forEach(function(post) {
          var li = document.createElement('li');
          li.innerHTML = '<strong>Title:</strong> ' + post.title + '<br>' +
                         '<strong>Body:</strong> ' + post.body;
          list.appendChild(li);
        });
      })
      .catch(function() {
        document.getElementById('status').textContent = 'Failed to load data';
      });
