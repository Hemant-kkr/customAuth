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
function logout() {
  fetch(`${BASE_URL}/api/auth/logout`, {
    method: "GET",
  }).then((res) => {
    console.log(res);
    if (res.redirected) {
      console.log("1");
      window.location.href = res.url;
    } else {
      console.log("2");
      alert("Logout Succesfully");
    }
  });
}
