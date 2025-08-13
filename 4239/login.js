const loginForm = document.getElementById('loginForm');
const loginErrorMsg = document.getElementById('errorMsg');

loginForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const username = loginForm.username.value.trim();
  const password = loginForm.password.value;

  if (!username || !password) {
    loginErrorMsg.textContent = 'Please fill in all fields.';
    return;
  }

  loginErrorMsg.textContent = '';
  alert(`Logged in as: ${username}`);

  // Reset form
  loginForm.reset();
});
