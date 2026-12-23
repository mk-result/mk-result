
document.addEventListener("DOMContentLoaded", async () => {
  // 1. Supabase configuration check
  const URL = window.MK_SUPABASE_URL;
  const KEY = window.MK_SUPABASE_ANON_KEY;

  if (!URL || !KEY || !window.supabase) {
    alert("Supabase configuration missing. config.js check karein.");
    return;
  }

  // 2. Create Supabase client
  const db = window.supabase.createClient(URL, KEY);

  // 3. HTML elements
  const emailInput = document.getElementById("adminEmail");
  const passwordInput = document.getElementById("adminPassword");
  const loginBtn = document.getElementById("loginBtn");
  const loginForm = document.getElementById("loginForm");
  const message = document.getElementById("loginMessage");
  const adminPanel = document.getElementById("adminPanel");
  const logoutBtn = document.getElementById("logoutBtn");

  function showMessage(text, error = false) {
    if (message) {
      message.textContent = text;
      message.style.color = error ? "red" : "green";
    } else {
      alert(text);
    }
  }

  // 4. Check whether user is an admin
  async function checkAdmin(user) {
    const { data, error } = await db
      .from("admin_users")
      .select("user_id")
      .eq("user_id", user.id)
      .maybeSingle();

    if (error) {
      throw new Error("Admin check failed: " + error.message);
    }

    if (!data) {
      await db.auth.signOut();
      throw new Error(
        "Aapka account Admin nahi hai. admin_users table mein user add karein."
      );
    }

    return true;
  }

  // 5. Show admin panel
  function showAdminPanel() {
    if (loginForm) loginForm.style.display = "none";
    if (adminPanel) adminPanel.style.display = "block";
    showMessage("Admin login successful!");
  }

  // 6. Login function
  async function login() {
    const email = emailInput?.value.trim();
    const password = passwordInput?.value;

    if (!email || !password) {
      showMessage("Email aur password dono bhariye.", true);
      return;
    }

    if (loginBtn) loginBtn.disabled = true;
    showMessage("Logging in...");

    try {
      const { data, error } = await db.auth.signInWithPassword({
        email,
        password
      });

      if (error) throw error;

      await checkAdmin(data.user);
      showAdminPanel();

    } catch (error) {
      showMessage(error.message, true);
    } finally {
      if (loginBtn) loginBtn.disabled = false;
    }
  }

  // 7. Login button and form
  if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      login();
    });
  } else if (loginBtn) {
    loginBtn.addEventListener("click", login);
  }

  // 8. Logout
  if (logoutBtn) {
    logoutBtn.addEventListener("click", async () => {
      await db.auth.signOut();
      if (adminPanel) adminPanel.style.display = "none";
      if (loginForm) loginForm.style.display = "block";
      if (passwordInput) passwordInput.value = "";
      showMessage("You have logged out.");
    });
  }

  // 9. Check existing login session
  const { data } = await db.auth.getSession();

  if (data.session) {
    try {
      await checkAdmin(data.session.user);
      showAdminPanel();
    } catch (error) {
      showMessage(error.message, true);
    }
  }
});
