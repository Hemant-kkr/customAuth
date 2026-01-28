const BASE_URL = "http://localhost:5000";

function display(recentQuestions) {
  const container = document.getElementById("recentQuestions");

  if (recentQuestions.length > 0) {
    document.querySelector("#totalQuestions").innerHTML =
      recentQuestions.length + " Questions";

    container.innerHTML = "";

    recentQuestions.forEach((question) => {
      const card = document.createElement("div");
      card.className = "card mb-2";

      const cardBody = document.createElement("div");
      cardBody.className = "card-body";

      const flexDiv = document.createElement("div");
      flexDiv.className = "d-flex justify-content-between align-items-start";

      const leftDiv = document.createElement("div");
      leftDiv.className = "flex-grow-1";

      const title = document.createElement("h6");
      title.className = "mb-1";
      title.textContent = question.description;

      const small = document.createElement("small");
      small.className = "text-muted";

      const badge = document.createElement("span");
      badge.className = "badge bg-info text-dark me-2";
      badge.textContent = question.category;

      const clockIcon = document.createElement("i");
      clockIcon.className = "far fa-clock me-1";

      const timeText = document.createTextNode(`${timeAgo(question.createdAt)}` + " ");

      const commentIcon = document.createElement("i");
      commentIcon.className = "fas fa-comments ms-3 me-1";

      const answerText = document.createTextNode(
        `${question.answers.length}` + " answers"
      );

      const button = document.createElement("button");
      button.className = "btn btn-sm btn-outline-primary";
      button.textContent = "View";
       button.addEventListener("click", () => {
    window.location.href = `/reqquestion?qid=${question.questionId}`;
  });
      small.append(badge, clockIcon, timeText, commentIcon, answerText);
      leftDiv.append(title, small);
      flexDiv.append(leftDiv, button);
      cardBody.appendChild(flexDiv);
      card.appendChild(cardBody);
      container.appendChild(card);
    });
  }
}

(async function () {
  try {
    const userRes = await fetch(`${BASE_URL}/api/question/userq`, {
      method: "GET",
      headers: { "content-type": "application/json" }
    });

    const userResult = await userRes.json();

    if (userResult.status) {
      userQuestions = userResult.userQuestions;
      display(userQuestions);
    }
  } catch (error) {
    console.error(error);
  }
})();
