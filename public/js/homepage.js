
const mainContent = document.querySelector("#mainContent");
const BASE_URL = "http://localhost:5000";
const allPosts = document.querySelector("#allPosts");
let AllQuestions = [];
let userQuestions = [];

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
// Function to create a Bootstrap card
function createQuestionCard(question, author) {
  const card = document.createElement("div");
  card.className = "card shadow-sm mb-3 question-card position-relative";

  const cardBody = document.createElement("div");
  cardBody.className = "card-body";

  // Replies Badge (Top Right)
  const replyBadge = document.createElement("span");
  replyBadge.className =
    "position-absolute top-0 end-0 translate-middle badge rounded-pill bg-success";
  replyBadge.style.fontSize = "12px";
  replyBadge.textContent = `${question.answers.length     || 0} Replies`;

  // Title with icon
  const titleWrapper = document.createElement("div");
  titleWrapper.className = "d-flex align-items-start mb-2";

  const icon = document.createElement("i");
  icon.className = "fas fa-question-circle text-primary me-2 mt-1";

  const title = document.createElement("h5");
  title.className = "card-title text-primary mb-0 flex-grow-1";
  title.textContent =
    question.description.slice(0, 80) +
    (question.description.length > 80 ? "..." : "");

  titleWrapper.append(icon, title);

  // Category badge
  const category = document.createElement("span");
  category.className = "badge bg-info text-dark category-badge mb-3";
  category.textContent = question.category;

  // Author section
  const authorDiv = document.createElement("div");
  authorDiv.className = "d-flex align-items-center mt-3 pt-3 border-top";

  const avatar = document.createElement("img");
  avatar.src = author.avatarUrl;
  avatar.alt = "Author Avatar";
  avatar.className = "rounded-circle me-2";
  avatar.width = 40;
  avatar.height = 40;

  const authorInfo = document.createElement("div");
  authorInfo.className = "flex-grow-1";

  const authorName = document.createElement("strong");
  authorName.textContent = author.name;

  const authorId = document.createElement("small");
  authorId.className = "text-muted d-block";
  authorId.textContent = `User ID: ${author.userId}`;

  authorInfo.append(authorName, authorId);
  authorDiv.append(avatar, authorInfo);

  // Metadata + View Button Row
  const metaDiv = document.createElement("div");
  metaDiv.className = "d-flex justify-content-between align-items-center mt-3";

  const metaLeft = document.createElement("div");

  const createdAt = document.createElement("small");
  createdAt.className = "text-muted me-3";
  createdAt.innerHTML = `<i class="far fa-clock me-1"></i>${timeAgo(
    question.createdAt
  )}`;

  const questionId = document.createElement("small");
  questionId.className = "text-muted";
  questionId.innerHTML = `<i class="fas fa-hashtag me-1"></i>${question.questionId}`;

  metaLeft.append(createdAt, questionId);

  // View Button
  const viewBtn = document.createElement("button");
  viewBtn.className = "btn btn-sm btn-outline-primary";
  viewBtn.innerHTML = `<i class="fas fa-eye me-1"></i>View`;

  viewBtn.addEventListener("click", () => {
    window.location.href = `/reqquestion?qid=${question.questionId}`;
  });

  metaDiv.append(metaLeft, viewBtn);

  // Assemble card
  cardBody.append(replyBadge, titleWrapper, category, authorDiv, metaDiv);
  card.appendChild(cardBody);

  return card;
}


// Event listener for adding questions
mainContent.addEventListener("click", async (e) => {
  e.preventDefault();
  if (e.target.closest("#addQuestionBtn")) {
    const questionInput = document.querySelector("#questionInput");
    const categorySelect = document.querySelector("#categorySelect");
    
    const questionDescription = questionInput.value;
    const questionCategory = categorySelect.value;

    if (!questionDescription || !questionCategory) {
      alert("All fields are required!");
      return;
    }

    const question = {
      description: questionDescription,
      category: questionCategory,
    };

    try {
      const res = await fetch(`${BASE_URL}/api/question/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: question }),
      });

      if (res.redirected) {
        window.location.href = res.url;
        return;
      }

      const data = await res.json();
      if (data.status === true) {
        console.log(data)
        const questionDetails = data.questtionDetail;

        const author = data.author;

        allPosts.prepend(createQuestionCard(questionDetails, author));
        
        // Clear form
        questionInput.value = "";
        categorySelect.value = "";
        
        // Show success message
        const alert = document.createElement("div");
        alert.className = "alert alert-success alert-dismissible fade show mt-3";
        alert.innerHTML = `
          <i class="fas fa-check-circle me-2"></i>Question added successfully!
          <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        e.target.closest(".card-body").appendChild(alert);
        setTimeout(() => alert.remove(), 3000);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to add question. Please try again.");
    }
  }
});


(async function () {
  try {
    const allRes = await fetch(`${BASE_URL}/api/question/allques`, {
      method: 'GET',
      headers: { "content-type": "application/json" }
    });
    const allResult = await allRes.json();
    if (allResult.status) {
      AllQuestions = allResult.AllQuestions;
    console.log( "hey",AllQuestions.answers);
      AllQuestions.forEach(element => {
        allPosts.appendChild(createQuestionCard(element, element.author));
      });
    }
  } catch (err) {
    console.error(err);
    allPosts.innerHTML = `
      <div class="alert alert-warning">
        <i class="fas fa-exclamation-triangle me-2"></i>
        Failed to load questions. Please refresh the page.
      </div>
    `;
  }
})();