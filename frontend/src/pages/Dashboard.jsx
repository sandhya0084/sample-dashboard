import { useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import "./Dashboard.css";

export default function Dashboard() {
  const [activePage, setActivePage] = useState("courses");
  const [notifications, setNotifications] = useState([
    { id: 1, message: "New course available: Advanced React", time: "2 hours ago", unread: true },
    { id: 2, message: "You completed 50% of JavaScript course", time: "1 day ago", unread: true },
    { id: 3, message: "Weekly learning stats updated", time: "3 days ago", unread: false },
  ]);

  const courses = [
    {
      id: 1,
      title: "PHP Developer",
      videos: 24,
      progress: 45,
      icon: "https://cdn-icons-png.flaticon.com/512/919/919830.png",
    },
    {
      id: 2,
      title: "Python Programming",
      videos: 236,
      progress: 60,
      icon: "https://cdn-icons-png.flaticon.com/512/5968/5968350.png",
    },
    {
      id: 3,
      title: "Figma Design",
      videos: 87,
      progress: 30,
      icon: "https://cdn-icons-png.flaticon.com/512/5968/5968705.png",
    },
    {
      id: 4,
      title: "UI With Sketch",
      videos: 29,
      progress: 80,
      icon: "https://cdn-icons-png.flaticon.com/512/5968/5968701.png",
    },
    {
      id: 5,
      title: "JavaScript",
      videos: 156,
      progress: 75,
      icon: "https://cdn-icons-png.flaticon.com/512/5968/5968292.png",
    },
    {
      id: 6,
      title: "React",
      videos: 89,
      progress: 50,
      icon: "https://cdn-icons-png.flaticon.com/512/16841/16841216.png",
    },
    {
      id: 7,
      title: "Node.js",
      videos: 67,
      progress: 40,
      icon: "https://cdn-icons-png.flaticon.com/512/919/919825.png",
    },
    {
      id: 8,
      title: "Angular",
      videos: 94,
      progress: 20,
      icon: "https://cdn-icons-png.flaticon.com/512/919/919842.png",
    },
  ];

  const tricks = [
    { id: 1, title: "10 JavaScript Tips", views: "2.5K", icon: "💡" },
    { id: 2, title: "React Performance Tricks", views: "1.8K", icon: "⚡" },
    { id: 3, title: "CSS Advanced Tricks", views: "3.2K", icon: "🎨" },
    { id: 4, title: "Database Optimization", views: "1.5K", icon: "🚀" },
  ];

  const alerts = [
    { id: 1, type: "warning", message: "Complete your profile to get badges" },
    { id: 2, type: "info", message: "New course: Web3 & Blockchain" },
    { id: 3, type: "success", message: "Congratulations! You've earned a badge" },
  ];

  const favorites = [
    { id: 1, title: "React Hooks", icon: "⭐" },
    { id: 2, title: "JavaScript ES6", icon: "⭐" },
    { id: 3, title: "CSS Flexbox", icon: "⭐" },
    { id: 4, title: "API Design", icon: "⭐" },
  ];

  // Learning curve data
  const learningCurveData = [
    { day: "Mon", hours: 2, completed: 1 },
    { day: "Tue", hours: 3, completed: 2 },
    { day: "Wed", hours: 4, completed: 3 },
    { day: "Thu", hours: 2.5, completed: 1 },
    { day: "Fri", hours: 5, completed: 4 },
    { day: "Sat", hours: 3.5, completed: 2 },
    { day: "Sun", hours: 4, completed: 3 },
  ];

  // Progress data for pie chart
  const progressData = [
    { name: "Completed", value: 35, color: "#0a2cff" },
    { name: "In Progress", value: 45, color: "#FFB84D" },
    { name: "To Do", value: 20, color: "#E0E0E0" },
  ];

  const handleNotificationClick = (id) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const handleExploreMore = () => {
    setActivePage("explore");
    window.scrollTo(0, 0);
  };

  const handleLearnMore = (courseId) => {
    alert(`Starting course: ${courses.find(c => c.id === courseId)?.title}`);
    console.log(`Learn more clicked for course ${courseId}`);
  };

  const handleEnrollNow = (courseId) => {
    alert(`Successfully enrolled in: ${courses.find(c => c.id === courseId)?.title}`);
    console.log(`Enrolled in course ${courseId}`);
  };

  const handleReadMore = (trickId) => {
    alert(`Reading: ${tricks.find(t => t.id === trickId)?.title}`);
    console.log(`Read more clicked for trick ${trickId}`);
  };

  const handleLearnFavorite = (favTitle) => {
    alert(`Learning: ${favTitle}`);
    console.log(`Learn clicked for favorite: ${favTitle}`);
  };

  return (
    <div className="app">
      {/* Sidebar */}
      <aside className="icon-sidebar">
        <div className="logo-circle">T</div>
        <nav>
          <span className="active" onClick={() => setActivePage("courses")}>🏠</span>
          <span onClick={() => setActivePage("explore")}>🔍</span>
          <span onClick={() => setActivePage("tricks")}>📚</span>
          <span onClick={() => setActivePage("alerts")}>🔔</span>
          <span onClick={() => setActivePage("favorites")}>⭐</span>
        </nav>
      </aside>

      {/* Main */}
      <main className="main-content">
        {/* Top bar */}
        <header className="top-bar">
          <input className="search" placeholder="Search anything..." />
          <div className="top-bar-right">
            <button className="explore-btn" onClick={handleExploreMore}>+ Explore More</button>
            <div className="notification-icon">
              🔔
              {notifications.length > 0 && (
                <span className="notification-badge">{notifications.length}</span>
              )}
            </div>
          </div>
        </header>

        {/* Page header */}
        <section className="page-header">
          <h1>Learn New Skills</h1>
          <p>One Simple Price. Unlimited Skills</p>
        </section>

        {/* Courses Page */}
        {activePage === "courses" && (
          <>
            {/* Learning Stats Row */}
            <div className="stats-row">
              {/* Pie Chart */}
              <div className="stat-card pie-chart-card">
                <h3>Learning Progress</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={progressData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {progressData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="pie-legend">
                  {progressData.map((item) => (
                    <div key={item.name} className="legend-item">
                      <span style={{ backgroundColor: item.color }}></span>
                      <span>{item.name}: {item.value}%</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Learning Curve */}
              <div className="stat-card learning-curve-card">
                <h3>Learning Curve</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={learningCurveData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Line 
                      type="monotone" 
                      dataKey="hours" 
                      stroke="#0a2cff" 
                      strokeWidth={3}
                      dot={{ fill: "#0a2cff", r: 5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Stats Cards */}
              <div className="stat-card">
                <div className="stat-content">
                  <div className="stat-number">156</div>
                  <div className="stat-label">Total Hours</div>
                  <div className="stat-subtext">+12 this week</div>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-content">
                  <div className="stat-number">8</div>
                  <div className="stat-label">Courses</div>
                  <div className="stat-subtext">In Progress</div>
                </div>
              </div>
            </div>

            {/* Courses Title */}
            <div className="section-header">
              <h2>My Courses</h2>
              <a href="#" className="view-all">View All →</a>
            </div>

            {/* Courses Grid */}
            <section className="courses-row">
              {courses.map((course) => (
                <div className="course-card" key={course.id}>
                  <div className="course-body">
                    <img src={course.icon} alt={course.title} />
                    <h3>{course.title}</h3>
                    <span>{course.videos} Videos</span>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${course.progress}%` }}></div>
                    </div>
                    <span className="progress-text">{course.progress}% Complete</span>
                  </div>

                  <div className="course-footer">
                    <span onClick={() => handleLearnMore(course.id)} style={{cursor: "pointer"}}>Learn More</span>
                    <span>→</span>
                  </div>
                </div>
              ))}
            </section>
          </>
        )}

        {/* Explore Page */}
        {activePage === "explore" && (
          <>
            <div className="section-header">
              <h2>Explore New Courses</h2>
            </div>
            <section className="explore-grid">
              {courses.slice(0, 4).map((course) => (
                <div className="explore-card" key={course.id}>
                  <div className="explore-icon">{course.icon ? <img src={course.icon} alt={course.title} /> : "📚"}</div>
                  <h3>{course.title}</h3>
                  <p>{course.videos} Video Lessons</p>
                  <button className="enroll-btn" onClick={() => handleEnrollNow(course.id)}>Enroll Now</button>
                </div>
              ))}
            </section>
          </>
        )}

        {/* Tricks Page */}
        {activePage === "tricks" && (
          <>
            <div className="section-header">
              <h2>Tips & Tricks</h2>
            </div>
            <section className="tricks-grid">
              {tricks.map((trick) => (
                <div className="trick-card" key={trick.id}>
                  <div className="trick-icon">{trick.icon}</div>
                  <h3>{trick.title}</h3>
                  <span className="views">👀 {trick.views} views</span>
                  <button className="read-btn" onClick={() => handleReadMore(trick.id)}>Read More</button>
                </div>
              ))}
            </section>
          </>
        )}

        {/* Alerts Page */}
        {activePage === "alerts" && (
          <>
            <div className="section-header">
              <h2>Notifications & Alerts</h2>
            </div>
            <section className="alerts-section">
              {alerts.map((alert) => (
                <div key={alert.id} className={`alert alert-${alert.type}`}>
                  <span className="alert-icon">
                    {alert.type === "warning" && "⚠️"}
                    {alert.type === "info" && "ℹ️"}
                    {alert.type === "success" && "✅"}
                  </span>
                  <span>{alert.message}</span>
                </div>
              ))}
              <div className="notifications-list">
                <h3>Recent Notifications</h3>
                {notifications.map((notif) => (
                  <div key={notif.id} className={`notification-item ${notif.unread ? "unread" : ""}`}>
                    <div>
                      <p>{notif.message}</p>
                      <span className="notif-time">{notif.time}</span>
                    </div>
                    <button 
                      className="dismiss-btn"
                      onClick={() => handleNotificationClick(notif.id)}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {/* Favorites Page */}
        {activePage === "favorites" && (
          <>
            <div className="section-header">
              <h2>My Favorites</h2>
            </div>
            <section className="favorites-grid">
              {favorites.map((fav) => (
                <div className="favorite-card" key={fav.id}>
                  <div className="favorite-star">{fav.icon}</div>
                  <h3>{fav.title}</h3>
                  <button className="favorite-btn" onClick={() => handleLearnFavorite(fav.title)}>Learn</button>
                </div>
              ))}
            </section>
          </>
        )}
      </main>
    </div>
  );
}
