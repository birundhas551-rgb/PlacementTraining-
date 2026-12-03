
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

// ==========================================
// USER MANAGEMENT BACKEND - PORT 5001
// ==========================================

const api = axios.create({
  baseURL: `${
    import.meta.env.VITE_API_URL || "http://localhost:5001"
  }/api`
});

// AUTOMATIC JWT AUTHORIZATION HEADER
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("um_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// ==========================================
// JWT AUTHENTICATION BACKEND - PORT 5002
// ==========================================

const authApi = axios.create({
  baseURL: "http://localhost:5002/api/auth"
});

// EMPTY USER FORM
const emptyForm = {
  name: "",
  email: "",
  phone: "",
  age: ""
};

function App() {
  // ==========================================
  // AUTHENTICATION STATES
  // ==========================================

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  const [adminName, setAdminName] = useState("");

  // ==========================================
  // DASHBOARD STATES
  // ==========================================

  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(emptyForm);

  const [editing, setEditing] = useState(null);

  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState("");

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // ==========================================
  // VERIFY EXISTING JWT TOKEN
  // ==========================================

  useEffect(() => {
    const verifyToken = async () => {
      const token = localStorage.getItem("um_token");

      if (!token) {
        setAuthLoading(false);
        return;
      }

      try {
        const response = await authApi.get("/profile", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const user = response.data.user;

        if (user?.role?.toLowerCase() !== "admin") {
          throw new Error("Admin access required.");
        }

        setAdminName(user.name || user.email || "Admin");
        setIsLoggedIn(true);

      } catch (err) {
        console.error("Token verification failed:", err);

        localStorage.removeItem("um_token");

        setIsLoggedIn(false);
        setAdminName("");

      } finally {
        setAuthLoading(false);
      }
    };

    verifyToken();
  }, []);

  // ==========================================
  // ADMIN LOGIN
  // ==========================================

  const handleLogin = async (e) => {
    e.preventDefault();

    setLoginError("");

    try {
      setLoginLoading(true);

      const response = await authApi.post("/login", {
        email: loginEmail.trim(),
        password: loginPassword
      });

      const { token, user } = response.data;

      if (!token) {
        throw new Error("Authentication token not received.");
      }

      if (user?.role?.toLowerCase() !== "admin") {
        throw new Error(
          "Access denied. Please use an Admin account."
        );
      }

      localStorage.setItem("um_token", token);

      setAdminName(user.name || user.email || "Admin");
      setIsLoggedIn(true);

      setLoginEmail("");
      setLoginPassword("");

    } catch (err) {
      console.error("Login error:", err);

      setLoginError(
        err.response?.data?.message ||
        err.message ||
        "Login failed. Please try again."
      );

    } finally {
      setLoginLoading(false);
    }
  };

  // ==========================================
  // LOGOUT
  // ==========================================

  const handleLogout = () => {
    localStorage.removeItem("um_token");

    setIsLoggedIn(false);
    setAdminName("");

    setUsers([]);
    setForm(emptyForm);

    setEditing(null);
    setSelectedFile(null);

    setError("");
    setSuccess("");
    setLoginError("");
  };

  // ==========================================
  // IMAGE PREVIEW
  // ==========================================

  useEffect(() => {
    if (!selectedFile) {
      setPreview("");
      return;
    }

    const imageUrl = URL.createObjectURL(selectedFile);

    setPreview(imageUrl);

    return () => {
      URL.revokeObjectURL(imageUrl);
    };
  }, [selectedFile]);

  // ==========================================
  // GET ALL USERS
  // ==========================================

  const loadUsers = async () => {
    try {
      setLoading(true);

      const response = await api.get("/users");

      const usersData = response.data.users;

      if (!Array.isArray(usersData)) {
        throw new Error(
          "Invalid response from User Management backend."
        );
      }

      setUsers(usersData);
      setError("");

      return true;

    } catch (err) {
      console.error("Load users error:", err);

      setError(
        err.response?.data?.message ||
        err.message ||
        "Unable to load users. Check your backend."
      );

      return false;

    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // LOAD USERS AFTER LOGIN
  // ==========================================

  useEffect(() => {
    if (isLoggedIn) {
      loadUsers();
    }
  }, [isLoggedIn]);

  // ==========================================
  // FORM CHANGE
  // ==========================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // ==========================================
  // SELECT PROFILE IMAGE
  // ==========================================

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      e.target.value = "";
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("Image size must be less than 10 MB.");
      e.target.value = "";
      return;
    }

    setError("");
    setSuccess("");

    setSelectedFile(file);
  };

  // ==========================================
  // CLOUDINARY IMAGE UPLOAD
  // ==========================================

  const uploadProfileImage = async (userId, file) => {
    const formData = new FormData();

    // Backend Multer field name is "file"
    formData.append("file", file);

    const response = await api.post(
      `/users/${userId}/upload`,
      formData
    );

    return response.data;
  };

  // ==========================================
  // ADD USER / UPDATE USER
  // ==========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    try {
      setSaving(true);

      let userId;

      const wasEditing = Boolean(editing);
      const hadSelectedFile = Boolean(selectedFile);

      // ======================================
      // UPDATE EXISTING USER
      // ======================================

      if (editing) {
        const existingUser = users.find(
          (user) => user._id === editing
        );

        const response = await api.put(
          `/users/${editing}`,
          {
            name: form.name.trim(),
            email: form.email.trim(),

            // Phone is required by the MongoDB schema
            phone: form.phone.trim() || existingUser?.phone || "",

            // Preserve existing age if not entered
            age:
              form.age !== ""
                ? Number(form.age)
                : existingUser?.age
          }
        );

        userId = response.data.user?._id || editing;
      }

      // ======================================
      // CREATE NEW USER
      // ======================================

      else {
        const response = await api.post(
          "/users",
          {
            name: form.name.trim(),
            email: form.email.trim(),
            phone: form.phone.trim(),
            age: Number(form.age)
          }
        );

        userId = response.data.user?._id;

        if (!userId) {
          throw new Error(
            "User created, but backend did not return user ID."
          );
        }
      }

      // ======================================
      // CLOUDINARY IMAGE UPLOAD
      // ======================================

      if (selectedFile) {
        await uploadProfileImage(userId, selectedFile);
      }

      // ======================================
      // CLEAR FORM
      // ======================================

      setForm(emptyForm);
      setEditing(null);
      setSelectedFile(null);

      // ======================================
      // REFRESH USERS
      // ======================================

      const refreshed = await loadUsers();

      if (refreshed) {
        setSuccess(
          wasEditing
            ? hadSelectedFile
              ? "User updated and profile image uploaded successfully!"
              : "User updated successfully!"
            : hadSelectedFile
              ? "User added and profile image uploaded successfully!"
              : "User added successfully!"
        );
      } else {
        setSuccess(
          "User saved successfully, but refreshing the list failed."
        );
      }

    } catch (err) {
      console.error("Save user error:", err);
      console.error("Backend response:", err.response?.data);
      console.error("Status:", err.response?.status);

      setError(
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        "Operation failed. Please try again."
      );

    } finally {
      setSaving(false);
    }
  };

  // ==========================================
  // EDIT USER
  // ==========================================

  const startEdit = (user) => {
    setEditing(user._id);

    setForm({
      name: user.name || "",
      email: user.email || "",
      phone: user.phone || "",
      age: user.age ?? ""
    });

    setSelectedFile(null);

    setError("");
    setSuccess("");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // ==========================================
  // CANCEL EDIT
  // ==========================================

  const cancelEdit = () => {
    setEditing(null);

    setForm(emptyForm);
    setSelectedFile(null);

    setError("");
    setSuccess("");
  };

  // ==========================================
  // DELETE USER
  // ==========================================

  const deleteUser = async (id) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this user?"
      )
    ) {
      return;
    }

    try {
      setError("");
      setSuccess("");

      await api.delete(`/users/${id}`);

      if (editing === id) {
        cancelEdit();
      }

      const refreshed = await loadUsers();

      if (refreshed) {
        setSuccess("User deleted successfully!");
      }

    } catch (err) {
      console.error("Delete user error:", err);

      setError(
        err.response?.data?.message ||
        err.message ||
        "Unable to delete user."
      );
    }
  };

  // ==========================================
  // AUTHENTICATION LOADING
  // ==========================================

  if (authLoading) {
    return (
      <div className="login-loading">
        Checking authentication...
      </div>
    );
  }

  // ==========================================
  // LOGIN PAGE
  // ==========================================

  if (!isLoggedIn) {
    return (
      <main className="login-page">
        <div className="login-card">

          <div className="login-logo">
            UM
          </div>

          <h1>Welcome Back!</h1>

          <p>
            Sign in to your User Management Dashboard
          </p>

          {loginError && (
            <div className="alert error">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin}>

            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter your email"
              value={loginEmail}
              onChange={(e) =>
                setLoginEmail(e.target.value)
              }
              required
            />

            <label>Password</label>

            <input
              type="password"
              placeholder="Enter your password"
              value={loginPassword}
              onChange={(e) =>
                setLoginPassword(e.target.value)
              }
              required
            />

            <button
              type="submit"
              className="primary-btn"
              disabled={loginLoading}
            >
              {loginLoading ? "Signing in..." : "Login"}
            </button>

          </form>

          <small>
            Secure Admin Authentication · JWT
          </small>

        </div>
      </main>
    );
  }

  // ==========================================
  // ADMIN DASHBOARD
  // ==========================================

  return (
    <main className="dashboard">

      {/* HEADER */}

      <header className="topbar">

        <div className="brand">

          <div className="brand-icon">
            UM
          </div>

          <div>
            <h2>User Management</h2>
            <p>Manage your users and records</p>
          </div>

        </div>

        <div className="header-actions">

          <button
            className="refresh-btn"
            onClick={loadUsers}
            disabled={loading}
          >
            ↻ Refresh
          </button>

          <button
            className="logout-btn"
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>

      </header>

      {/* WELCOME SECTION */}

      <section className="welcome">

        <div>

          <span className="eyebrow">
            ADMIN DASHBOARD
          </span>

          <h1>
            Welcome back, {adminName || "Admin"}!
          </h1>

          <p>
            Manage your registered users from one place.
          </p>

        </div>

        <div className="welcome-icon">
          👥
        </div>

      </section>

      {/* STATISTICS */}

      <section className="stats">

        <div className="stat-card">

          <span>Total Users</span>

          <strong>{users.length}</strong>

          <small>Registered in MongoDB</small>

        </div>

        <div className="stat-card">

          <span>Active Users</span>

          <strong>
            {
              users.filter(
                (user) => user.isValidUser !== false
              ).length
            }
          </strong>

          <small>Currently marked valid</small>

        </div>

      </section>

      {/* ERROR MESSAGE */}

      {error && (
        <div className="alert error">
          {error}
        </div>
      )}

      {/* SUCCESS MESSAGE */}

      {success && (
        <div className="alert success">
          {success}
        </div>
      )}

      {/* MAIN CONTENT */}

      <section className="content-grid">

        {/* ADD / EDIT USER FORM */}

        <div className="panel form-panel">

          <div className="panel-heading">

            <div>

              <h2>
                {editing ? "Edit User" : "Add New User"}
              </h2>

              <p>
                {editing
                  ? "Update user details and profile image"
                  : "Enter details to register a user"}
              </p>

            </div>

            <span className="panel-icon">
              {editing ? "✎" : "+"}
            </span>

          </div>

          <form onSubmit={handleSubmit}>

            <label>Full Name</label>

            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter full name"
              minLength="3"
              maxLength="50"
              required
            />

            <label>Email Address</label>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="example@email.com"
              required
            />

            {/* PHONE NUMBER - AVAILABLE FOR ADD AND EDIT */}

            <label>Phone Number</label>

            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Enter phone number"
              required
            />

            {/* AGE - AVAILABLE FOR ADD AND EDIT */}

            <label>Age</label>

            <input
              type="number"
              name="age"
              value={form.age}
              onChange={handleChange}
              placeholder="Enter age"
              min="18"
              max="100"
              required
            />

            {/* CLOUDINARY IMAGE UPLOAD */}

            <label>Profile Image</label>

            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              disabled={saving}
            />

            <small>
              Supported image formats. Maximum size: 10 MB.
            </small>

            {/* IMAGE PREVIEW */}

            {(preview ||
              (editing &&
                users.find(
                  (user) => user._id === editing
                )?.fileUrl)) && (

              <div className="profile-preview">

                <img
                  src={
                    preview ||
                    users.find(
                      (user) => user._id === editing
                    )?.fileUrl
                  }
                  alt="Profile preview"
                  style={{
                    width: "110px",
                    height: "110px",
                    objectFit: "cover",
                    borderRadius: "50%",
                    marginTop: "12px"
                  }}
                />

                <p>
                  {preview
                    ? "Selected image preview"
                    : "Current profile image"}
                </p>

              </div>
            )}

            {/* SUBMIT BUTTON */}

            <button
              className="primary-btn"
              type="submit"
              disabled={saving}
            >
              {saving
                ? "Please wait..."
                : editing
                  ? "Save Changes"
                  : "+ Add User"}
            </button>

            {/* CANCEL BUTTON */}

            {editing && (

              <button
                className="cancel-btn"
                type="button"
                onClick={cancelEdit}
                disabled={saving}
              >
                Cancel
              </button>

            )}

          </form>

        </div>

        {/* REGISTERED USERS */}

        <div className="panel users-panel">

          <div className="panel-heading">

            <div>

              <h2>Registered Users</h2>

              <p>
                Users stored in your MongoDB database
              </p>

            </div>

            <span className="count-badge">
              {users.length}
            </span>

          </div>

          {loading ? (

            <div className="empty-state">
              Loading users...
            </div>

          ) : users.length === 0 ? (

            <div className="empty-state">

              <div className="empty-icon">
                👤
              </div>

              <h3>No users found</h3>

              <p>
                Add your first user using the form.
              </p>

            </div>

          ) : (

            <div className="table-wrap">

              <table>

                <thead>

                  <tr>
                    <th>User</th>
                    <th>Phone</th>
                    <th>Age</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>

                </thead>

                <tbody>

                  {users.map((user) => (

                    <tr key={user._id}>

                      <td>

                        <div className="user-cell">

                          {user.fileUrl ? (

                            <img
                              src={user.fileUrl}
                              alt={user.name}
                              className="avatar"
                              style={{
                                objectFit: "cover"
                              }}
                            />

                          ) : (

                            <div className="avatar">
                              {user.name
                                ?.charAt(0)
                                .toUpperCase()}
                            </div>

                          )}

                          <div>

                            <strong>{user.name}</strong>

                            <small>{user.email}</small>

                          </div>

                        </div>

                      </td>

                      <td>
                        {user.phone || "—"}
                      </td>

                      <td>
                        {user.age ?? "—"}
                      </td>

                      <td>

                        <span
                          className={`status ${
                            user.isValidUser === false
                              ? "inactive"
                              : ""
                          }`}
                        >
                          {user.isValidUser === false
                            ? "Inactive"
                            : "Active"}
                        </span>

                      </td>

                      <td>

                        <div className="actions">

                          <button
                            className="edit-btn"
                            onClick={() => startEdit(user)}
                          >
                            Edit
                          </button>

                          <button
                            className="delete-btn"
                            onClick={() =>
                              deleteUser(user._id)
                            }
                          >
                            Delete
                          </button>

                        </div>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

        </div>

      </section>

      {/* FOOTER */}

      <footer>
        © 2026 User Management Dashboard ·
        Connected to MongoDB Atlas & Cloudinary
      </footer>

    </main>
  );
}

export default App;
