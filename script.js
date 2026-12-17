let posts = JSON.parse(localStorage.getItem("posts")) || [
  {name:"MEHEDI", text:"From tomorrow I will be serious. Day 47."},
  {name:"ANONYMOUS", text:"Morning classes should be illegal."}
];

function show() {
  let html = "";
  posts.forEach(function(post, i) {
    html += "<article><small>" + post.name + "</small><p>" + post.text + "</p>" +
    "<button class=\"react\" onclick=\"react(" + i + ")\">♥ " + (post.likes || 0) + "</button></article>";
  });
  document.getElementById("feed").innerHTML = html;
}

function addPost() {
  let name = document.getElementById("name").value || "ANONYMOUS";
  let text = document.getElementById("text").value;
  if (text.trim() == "") return;
  posts.unshift({name:name.toUpperCase(), text:text});
  document.getElementById("text").value = "";
  localStorage.setItem("posts", JSON.stringify(posts));
  show();
}

show();

// Feature 3: Reactions — like a post (saved in browser)
function react(i) {
  posts[i].likes = (posts[i].likes || 0) + 1;
  localStorage.setItem("posts", JSON.stringify(posts));
  show();
}

// Feature 4: The Vote — opinion poll with live percentages
let votes = JSON.parse(localStorage.getItem("votes")) || [0, 0];
function vote(choice) {
  votes[choice]++;
  localStorage.setItem("votes", JSON.stringify(votes));
  showVotes();
}
function showVotes() {
  let total = votes[0] + votes[1];
  if (total == 0) return;
  let yes = Math.round(votes[0] / total * 100);
  document.getElementById("poll-result").textContent =
    "Yes " + yes + "% · No " + (100 - yes) + "% (" + total + " votes)";
}
showVotes();
