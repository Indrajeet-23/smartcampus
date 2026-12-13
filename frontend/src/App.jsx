
import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard, Users, CalendarDays, ClipboardCheck,
  BriefcaseBusiness, Bell, Trophy, FileText, MapPin,
  QrCode, ScanFace, Menu, LogOut
} from 'lucide-react';

const API = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

const nav = [
  ['Overview', LayoutDashboard],
  ['Attendance', ClipboardCheck],
  ['Timetable', CalendarDays],
  ['Students & Teachers', Users],
  ['Placements', BriefcaseBusiness],
  ['Sports & Events', Trophy],
  ['Forms', FileText],
  ['Notifications', Bell]
];

const roles = ['student', 'teacher', 'hod', 'admin'];

export default function App() {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('smartcampus_user'));
    } catch {
      return null;
    }
  });

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginRole, setLoginRole] = useState('student');
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState('');

  const [active, setActive] = useState('Overview');
  const [mobileOpen, setMobileOpen] = useState(false);

  const [notices, setNotices] = useState([]);
  const [placements, setPlacements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState('');

  // Login
  async function handleLogin(e) {
    e.preventDefault();
    setLoginError('');
    setLoginLoading(true);

    try {
      const response = await fetch(`${API}/api/login/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          username,
          password,
          role: loginRole
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || data.detail || data.message ||
          'Invalid username, password or role.'
        );
      }

      if (!data.token) {
        throw new Error('Login token was not returned by the backend.');
      }

      const loggedInUser = {
        username: data.username || username,
        role: data.role || loginRole,
        token: data.token
      };

      localStorage.setItem(
        'smartcampus_user',
        JSON.stringify(loggedInUser)
      );

      setUser(loggedInUser);
      setPassword('');
    } catch (error) {
      setLoginError(error.message);
    } finally {
      setLoginLoading(false);
    }
  }

  // Logout
  async function handleLogout() {
    try {
      if (user?.token) {
        await fetch(`${API}/api/logout/`, {
          method: 'POST',
          headers: {
            Authorization: `Token ${user.token}`
          }
        });
      }
    } catch (error) {
      console.error('Logout error:', error);
    }

    localStorage.removeItem('smartcampus_user');
    setUser(null);
    setUsername('');
    setPassword('');
    setLoginError('');
  }

  // Fetch dashboard data
  useEffect(() => {
    if (!user) return;

    let isMounted = true;

    async function loadData() {
      setLoading(true);

      try {
        const [noticeResponse, placementResponse] = await Promise.all([
          fetch(`${API}/api/notices/`),
          fetch(`${API}/api/placements/`)
        ]);

        if (!noticeResponse.ok || !placementResponse.ok) {
          throw new Error('Could not load dashboard data.');
        }

        const [noticeData, placementData] = await Promise.all([
          noticeResponse.json(),
          placementResponse.json()
        ]);

        if (isMounted) {
          setNotices(noticeData);
          setPlacements(placementData);
          setApiError('');
        }
      } catch (error) {
        if (isMounted) {
          setApiError(error.message);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadData();

    return () => {
      isMounted = false;
    };
  }, [user]);

  // Login screen
  if (!user) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#f3f6fc',
        padding: '20px',
        fontFamily: 'Arial, sans-serif'
      }}>
        <div style={{
          width: '100%',
          maxWidth: '420px',
          background: 'white',
          padding: '35px',
          borderRadius: '18px',
          boxShadow: '0 10px 40px rgba(0,0,0,0.08)'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '30px'
          }}>
            <div style={{
              background: '#526ff0',
              color: 'white',
              padding: '14px',
              borderRadius: '12px',
              fontWeight: 'bold'
            }}>SC</div>
            <div>
              <h2 style={{ margin: 0 }}>SmartCampus</h2>
              <small style={{ color: '#77839a' }}>COLLEGE ERP</small>
            </div>
          </div>

          <h1 style={{ fontSize: '27px', marginBottom: '8px' }}>
            Welcome Back!
          </h1>
          <p style={{ color: '#77839a', marginBottom: '25px' }}>
            Login to your campus account.
          </p>

          <form onSubmit={handleLogin}>
            <label>Login As</label>
            <select
              value={loginRole}
              onChange={e => setLoginRole(e.target.value)}
              style={fieldStyle}
            >
              {roles.map(role => (
                <option key={role} value={role}>
                  {role.toUpperCase()}
                </option>
              ))}
            </select>

            <label>Username</label>
            <input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={e => setUsername(e.target.value)}
              required
              style={fieldStyle}
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              style={fieldStyle}
            />

            {loginError && (
              <p style={{
                color: '#dc2626',
                background: '#fef2f2',
                padding: '12px',
                borderRadius: '8px'
              }}>
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loginLoading}
              style={{
                width: '100%',
                padding: '14px',
                background: '#526ff0',
                color: 'white',
                border: 'none',
                borderRadius: '9px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer',
                marginTop: '15px'
              }}
            >
              {loginLoading ? 'Logging in...' : 'Login to Dashboard'}
            </button>
          </form>

          <p style={{
            textAlign: 'center',
            color: '#8993a5',
            fontSize: '12px',
            marginTop: '25px'
          }}>
            Smart Campus ERP · Secure Login
          </p>
        </div>
      </div>
    );
  }

  const displayRole = user.role.toUpperCase();

  return (
    <div className="app">
      <aside className={mobileOpen ? 'sidebar open' : 'sidebar'}>
        <div className="brand">
          <div className="brandIcon">SC</div>
          <div>
            <b>SmartCampus</b>
            <small>COLLEGE ERP</small>
          </div>
        </div>

        <div className="roleLabel">WORKSPACE</div>

        {nav.map(([name, Icon]) => (
          <button
            key={name}
            onClick={() => {
              setActive(name);
              setMobileOpen(false);
            }}
            className={active === name ? 'nav active' : 'nav'}
          >
            <Icon size={18} />
            {name}
          </button>
        ))}

        <div className="sidebarFoot">
          <span className="dot" /> Logged in as {displayRole}
        </div>
      </aside>

      <main className="main">
        <header>
          <button
            className="menu"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <Menu />
          </button>

          <div>
            <span className="muted">Campus / </span>
            {active}
          </div>

          <div className="headerRight">
            <span>{user.username}</span>
            <div className="avatar">{displayRole[0]}</div>
            <button onClick={handleLogout} title="Logout">
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </header>

        <section className="content">
          <div className="welcome">
            <div>
              <p className="eyebrow">SMART CAMPUS ERP · LIVE DATA</p>
              <h1>Welcome, {user.username}</h1>
              <p className="muted">
                Your {displayRole} dashboard.
              </p>
            </div>
            <div className="campusBadge">
              ● Backend connected
            </div>
          </div>

          <div className="stats">
            <div className="stat">
              <span>Attendance</span>
              <strong>—</strong>
              <small>Attendance module pending</small>
            </div>

            <div className="stat">
              <span>Today's classes</span>
              <strong>—</strong>
              <small>Timetable module pending</small>
            </div>

            <div className="stat">
              <span>Placement drives</span>
              <strong>{placements.length}</strong>
              <small>Live from database</small>
            </div>

            <div className="stat">
              <span>Notifications</span>
              <strong>{notices.length}</strong>
              <small>Live from database</small>
            </div>
          </div>

          {apiError && (
            <div className="panel">
              <p>{apiError}</p>
            </div>
          )}

          <div className="grid">
            <div className="panel timetable">
              <div className="panelHead">
                <div>
                  <h2>Today's timetable</h2>
                  <p className="muted">Your scheduled classes</p>
                </div>
                <CalendarDays />
              </div>

              <div className="empty">
                <CalendarDays size={30} />
                <b>No timetable connected yet</b>
                <span>
                  Admin can add departments, rooms and class schedules.
                </span>
              </div>
            </div>

            <div className="panel">
              <div className="panelHead">
                <div>
                  <h2>Campus updates</h2>
                  <p className="muted">Live notices and announcements</p>
                </div>
                <Bell />
              </div>

              {loading ? (
                <p>Loading notices...</p>
              ) : notices.length > 0 ? (
                notices.map(n => (
                  <div className="notice" key={n.id}>
                    <label>{n.priority.toUpperCase()}</label>
                    <b>{n.title}</b>
                    <p>{n.message}</p>
                  </div>
                ))
              ) : (
                <p>No notices available.</p>
              )}
            </div>
          </div>

          <h2 className="sectionTitle">Placement opportunities</h2>

          <div className="grid">
            {loading ? (
              <div className="panel">Loading placements...</div>
            ) : placements.length > 0 ? (
              placements.map(p => (
                <div className="panel" key={p.id}>
                  <div className="panelHead">
                    <div>
                      <h2>{p.company}</h2>
                      <p className="muted">{p.role}</p>
                    </div>
                    <BriefcaseBusiness />
                  </div>

                  <div className="notice">
                    <b>Package: {p.package_lpa} LPA</b>
                    <p>Minimum CGPA: {p.minimum_cgpa}</p>
                    <p>Eligible branches: {p.allowed_branches}</p>
                    <p>Maximum backlogs: {p.max_active_backlogs}</p>
                    <p>Last date: {p.deadline}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="panel">No placement drives available.</div>
            )}
          </div>

          <h2 className="sectionTitle">Smart attendance tools</h2>

          <div className="tools">
            <div className="tool">
              <QrCode />
              <b>QR verification</b>
              <span>Teacher-created, time-limited attendance sessions.</span>
            </div>

            <div className="tool">
              <MapPin />
              <b>Campus GPS</b>
              <span>Location checks during an active attendance session.</span>
            </div>

            <div className="tool">
              <ScanFace />
              <b>Face verification</b>
              <span>Consent-based identity verification workflow.</span>
            </div>
          </div>

          <p className="footerNote">
            Smart Campus ERP · React Frontend · Django Backend
          </p>
        </section>
      </main>
    </div>
  );
}

const fieldStyle = {
  display: 'block',
  width: '100%',
  boxSizing: 'border-box',
  padding: '13px',
  marginTop: '8px',
  marginBottom: '20px',
  border: '1px solid #dce2ee',
  borderRadius: '8px',
  fontSize: '15px',
  background: 'white'
};
