const authForms = document.querySelector("#auth-forms");
const BASE_URL = "http://localhost:5000";
 

function showSignup() {
  document.getElementById("loginForm").classList.add("d-none");
  document.getElementById("signupForm").classList.remove("d-none");

  document.getElementById("loginTab").classList.remove("active");
  document.getElementById("signupTab").classList.add("active");

  document.getElementById('signup-submit-btn').classList.remove('btn-outline-light')
  document.getElementById('signup-submit-btn').classList.add('btn-light')
 document.getElementById('login-submit-btn').classList.remove('btn-light')
  document.getElementById('login-submit-btn').classList.add('btn-outline-light')


}

function showLogin() {
  document.getElementById("signupForm").classList.add("d-none");
  document.getElementById("loginForm").classList.remove("d-none");

  document.getElementById("signupTab").classList.remove("active");
  document.getElementById("loginTab").classList.add("active");

    document.getElementById('signup-submit-btn').classList.add('btn-outline-light')
  document.getElementById('signup-submit-btn').classList.remove('btn-light')
 document.getElementById('login-submit-btn').classList.add('btn-light')
  document.getElementById('login-submit-btn').classList.remove('btn-outline-light')
}

authForms.addEventListener("click", async (e) => {
  e.preventDefault();
  if (e.target.closest("#login-submit-btn")) {
    try {
      const inputs = e.target.closest("#loginForm").querySelectorAll("input");
      const email = inputs[0].value;
      const password = inputs[1].value;
      const userDetails = {
        email: email,
        password: password,
      };
      const res = await fetch(`${BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user: userDetails }),
      });
      const data = await res.json();
      if(data.redirect)
      {
        window.location.href=data.url;
      }
    } catch (err) {
      alert("Signup Error: " + err.message);
    }
  }

  if (e.target.closest("#signup-submit-btn")) {
    try {
        const inputs = e.target.closest("#signupForm").querySelectorAll("input");
        const name =inputs[0].value;
      const email = inputs[1].value;
      const password = inputs[2].value;
      const userDetails = {
        name:name,
        email: email,
        password: password,
      };
      const res = await fetch(`${BASE_URL}/api/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({user: userDetails}),
      });

      const data = await res.json();
      if(data.status)
      {
        showLogin();
      }
    } catch (err) {
         console.log("Signup Error: " + err.message);
    }
  }
});
