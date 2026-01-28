const BASE_URL = "http://localhost:5000";
const container = document.getElementById("answersContainer");
function timeAgo(timestamp) {
  let now = Date.now();
  let diff = Math.floor((now - timestamp) / 1000);

  if (diff < 60) {
    return diff + "s ago";
  } else if (diff < 3600) {
    return Math.floor(diff / 60) + "m ago";
  } else if (diff < 86400) {
    return Math.floor(diff / 3600) + "h ago";
  } else {
    let date = new Date(timestamp);
    return date.toLocaleDateString();
  }
}
// Get question ID from URL query parameter
function getQuestionId() {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get("qid");
}

function addClass(flag,callby) {
  if(callby==="ans")
  { 
    console.log(this)
    if (flag.up == "y") {
    this.querySelector("#upBtn").classList.add("bg-green");
  }
  if (flag.down == "y") {
    this.querySelector("#downBtn").classList.add("bg-green");
  }
  if (flag.up == "x") {
    this.querySelector("#upBtn").classList.remove("bg-green");
  }
  if (flag.down == "x") {
    this.querySelector("#downBtn").classList.remove("bg-green");
  }
  }
  else{
  if (flag.up == "y") {
    document.querySelector("#upvoteBtn").classList.add("bg-green");
  }
  if (flag.down == "y") {
    document.querySelector("#downvoteBtn").classList.add("bg-green");
  }
  if (flag.up == "x") {
    document.querySelector("#upvoteBtn").classList.remove("bg-green");
  }
  if (flag.down == "x") {
    document.querySelector("#downvoteBtn").classList.remove("bg-green");
  }
}
}
// Load question details
// async function loadQuestion() {
//   const questionId = getQuestionId();

//   if (!questionId) {
//     document.getElementById('questionContent').innerHTML =
//       '<div class="alert alert-danger">No question ID provided</div>';
//     return;
//   }

//   try {
//     const response = await fetch(`${BASE_URL}/api/question/${questionId}`);
//     const data = await response.json();

//     if (data.status && data.question) {
//       const question = data.question;

//       // Update question details
//       document.getElementById('questionTitle').textContent = question.description;
//       document.getElementById('questionContent').innerHTML = `<p class="lead">${question.description}</p>`;
//       document.getElementById('categoryBadge').textContent = question.category;
//       document.getElementById('questionDate').textContent = question.createdAt;
//       document.getElementById('voteCount').textContent = question.votes || 0;

//       // Update author info
//       document.getElementById('authorAvatar').src =
//         `https://ui-avatars.com/api/?name=${question.creatorName || 'User'}&size=40&background=2FA4E7&color=fff`;
//       document.getElementById('authorName').textContent = question.creatorName || 'Anonymous User';
//       document.getElementById('authorId').textContent = `User ID: ${question.creator}`;

//       // Update stats
//       document.getElementById('viewCount').textContent = question.views || 0;
//       document.getElementById('answerCount').textContent = question.answers?.length || 0;
//       document.getElementById('sidebarAnswerCount').textContent = question.answers?.length || 0;

//       // Load answers if available
//       if (question.answers && question.answers.length > 0) {
//         loadAnswers(question.answers);
//       }
//     } else {
//       document.getElementById('questionContent').innerHTML =
//         '<div class="alert alert-warning">Question not found</div>';
//     }
//   } catch (error) {
//     console.error('Error loading question:', error);
//     document.getElementById('questionContent').innerHTML =
//       '<div class="alert alert-danger">Failed to load question. Please try again.</div>';
//   }
// }

function appendAnswers(answer) {
  const card = document.createElement("div");
  card.className = `answer-card card mb-3 ${
    answer.isBest ? "best-answer" : ""
  }`;

  const avotecardBody = document.createElement("div");
  avotecardBody.setAttribute("id",answer.answerId)
  avotecardBody.className = "avote-card-body";
      avotecardBody.addEventListener("click", (Event) => {
      answerHandler(Event);
    });

  const row = document.createElement("div");
  row.className = "row";

  const voteCol = document.createElement("div");
  voteCol.className = "col-auto";

  const voteBox = document.createElement("div");
  voteBox.setAttribute("id", "answerVoteBox");
  voteBox.className = "vote-buttons";

  const upBtn = document.createElement("button");
   upBtn.setAttribute("id", "upBtn");
  upBtn.className = "vote-btn vote-btn-sm";
  upBtn.innerHTML = `<i class="fas fa-chevron-up"></i>`;

  const avoteCount = document.createElement("div");
  avoteCount.setAttribute("id", "avoteCount");
  avoteCount.className = "vote-count";
  avoteCount.textContent = answer.upvotes.length-answer.downvotes.length || 0;

  const downBtn = document.createElement("button");
  downBtn.setAttribute("id", "downBtn");
  downBtn.className = "vote-btn vote-btn-sm";
  downBtn.innerHTML = `<i class="fas fa-chevron-down"></i>`;

  voteBox.append(upBtn, avoteCount, downBtn);
  voteCol.appendChild(voteBox);

  const contentCol = document.createElement("div");
  contentCol.className = "col";

  if (answer.isBest) {
    const bestBadge = document.createElement("span");
    bestBadge.className = "badge bg-success mb-2";
    bestBadge.innerHTML = `<i class="fas fa-check me-1"></i>Best Answer`;
    contentCol.appendChild(bestBadge);
  }

  const content = document.createElement("p");
  content.textContent = answer.answer;

  const footer = document.createElement("div");
  footer.className = "d-flex justify-content-between align-items-center mt-3";

  const time = document.createElement("small");
  time.className = "text-muted";
  time.innerHTML = `<i class="far fa-clock me-1"></i>${timeAgo(answer.timestamp)}`;

  const authorBox = document.createElement("div");
  authorBox.className = "author-box";

  const authorFlex = document.createElement("div");
  authorFlex.className = "d-flex align-items-center";

  const avatar = document.createElement("img");
  avatar.src = `https://ui-avatars.com/api/?name=${
    answer.author.userName || "User"
  }&size=30&background=28a745&color=fff`;
  avatar.className = "rounded-circle me-2";
  avatar.width = 30;
  avatar.height = 30;

  const authorInfo = document.createElement("div");

  const authorName = document.createElement("small");
  authorName.className = "fw-bold d-block";
  authorName.textContent = answer.author.userName || "Anonymous";

  const reputation = document.createElement("small");
  reputation.className = "text-muted";
  reputation.textContent = `${answer.authorReputation || 0} reputation`;

  authorInfo.append(authorName, reputation);
  authorFlex.append(avatar, authorInfo);
  authorBox.appendChild(authorFlex);

  footer.append(time, authorBox);
  contentCol.append(content, footer);

  row.append(voteCol, contentCol);
  avotecardBody.appendChild(row);
  card.appendChild(avotecardBody);
  container.appendChild(card);
}
function loadAnswers(answers) {
  answers.forEach((item) => {
    appendAnswers(item);
  });
}


async function answerHandler(event) {
  const upBtn = event.target.closest("#upBtn");
  const downBtn = event.target.closest("#downBtn");

  if (!upBtn && !downBtn) return;

  const btn = upBtn ? "upvotes" : "downvotes";

  const voteCard = event.target.closest(".avote-card-body");
  const answerId = voteCard.id;
  const questionId = getQuestionId();

  try {
    const res = await fetch(
      `${BASE_URL}/api/question/avote?qid=${questionId}&aid=${answerId}&btn=${btn}`,
      { method: "GET" }
    );

    const data = await res.json();

    addClass.call(voteCard,data.flag, "ans");

    voteCard
      .querySelector("#answerVoteBox #avoteCount")
      .innerHTML = data.count;

  } catch (err) {
    console.error("Vote error:", err);
  }
}


document.getElementById("answerForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const questionId = getQuestionId();
  const answerContent = document.getElementById("answerContent").value;

  if (!answerContent.trim()) {
    alert("Please write an answer");
    return;
  }

  try {
    const response = await fetch(`${BASE_URL}/api/question/addanswer`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        questionId: questionId,
        content: answerContent,
      }),
    });

    const data = await response.json();

    if (data.status) {
      document.getElementById("answerContent").value = "";
      appendAnswers(data.answer);
      const alert = document.createElement("div");
      alert.className = "alert alert-success alert-dismissible fade show";
      alert.innerHTML = `
        <i class="fas fa-check-circle me-2"></i>Answer posted successfully!
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
      `;
      document.getElementById("answerForm").prepend(alert);

      setTimeout(() => {
        alert.remove();
      }, 2000);
    }
  } catch (error) {
    console.error("Error posting answer:", error);
    alert("Failed to post answer. Please try again.");
  }
});

// Handle voting
document.getElementById("upvoteBtn").addEventListener("click", async () => {
  const questionId = getQuestionId();
  fetch(`${BASE_URL}/api/question/vote?qid=${questionId}&btn=upvotes`, {
    method: "GET",
  })
    .then((res) => res.json())
    .then((data) => {
      document.querySelector("#voteCount").innerHTML = data.count;
      addClass(data.flag)
    });
});

document.getElementById("downvoteBtn").addEventListener("click", async () => {
  const questionId = getQuestionId();
  fetch(`${BASE_URL}/api/question/vote?qid=${questionId}&btn=downvotes`, {
    method: "GET",
  })
    .then((res) => res.json())
    .then((data) => {
            addClass(data.flag)
      document.querySelector("#voteCount").innerHTML = data.count;
    });
});

document.addEventListener("DOMContentLoaded", () => {
  // loadQuestion();
});

(function () {
  const qid = getQuestionId();
  fetch(`${BASE_URL}/api/question/reqAnswers?qid=${qid}`, {
    method: "GET",
  })
    .then((res) => res.json())
    .then((data) => {
      if (data.status) {
        loadAnswers(data.question.answers);
      }
    });
})();
