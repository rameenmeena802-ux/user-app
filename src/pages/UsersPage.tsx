import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Mail, Phone, Globe, Building2, Loader2, AlertCircle, User } from 'lucide-react';

interface UserData {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
  };
  address: {
    city: string;
    street: string;
  };
}

export default function UsersPage() {
  const [users, setUsers] = useState<UserData[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<UserData[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setUsers(data);
        setFilteredUsers(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch users');
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  useEffect(() => {
    const filtered = users.filter(
      (user) =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.company.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredUsers(filtered);
  }, [searchTerm, users]);

  return (
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      style={{ paddingTop: '120px', minHeight: '100vh', background: '#fcfaee' }}
    >
      {/* Header Section */}
      <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 40px 60px' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.8 }}
        >
          <p
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: '11px',
              fontWeight: 600,
              color: '#938977',
              letterSpacing: '3px',
              textTransform: 'uppercase',
              marginBottom: '16px',
            }}
          >
            JSONPlaceholder API
          </p>
          <h1
            style={{
              fontFamily: '"Cormorant Garamond", Georgia, serif',
              fontSize: 'clamp(36px, 5vw, 56px)',
              fontWeight: 400,
              color: '#180c04',
              lineHeight: 1.15,
              marginBottom: '16px',
            }}
          >
            User Directory
          </h1>
          <p
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: '14px',
              color: '#696969',
              lineHeight: 1.7,
              maxWidth: '500px',
              marginBottom: '40px',
            }}
          >
            Browse and search through {users.length} users fetched from the JSONPlaceholder API. 
            Click on any user to view their detailed profile.
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          style={{ position: 'relative', maxWidth: '500px', marginBottom: '48px' }}
        >
          <Search
            size={18}
            style={{
              position: 'absolute',
              left: '16px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#938977',
            }}
          />
          <input
            type="text"
            placeholder="Search by name, email, or company..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '14px 14px 14px 44px',
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: '13px',
              color: '#180c04',
              background: '#f0ece0',
              border: '1px solid rgba(24, 12, 4, 0.1)',
              borderRadius: '2px',
              outline: 'none',
              transition: 'border-color 0.3s ease',
            }}
            onFocus={(e) => {
              e.target.style.borderColor = '#c9a96e';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = 'rgba(24, 12, 4, 0.1)';
            }}
          />
        </motion.div>

        {/* Loading State */}
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '80px 0',
              gap: '16px',
            }}
          >
            <Loader2 size={32} style={{ color: '#c9a96e', animation: 'spin 1s linear infinite' }} />
            <p
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: '13px',
                color: '#696969',
              }}
            >
              Loading users from API...
            </p>
          </motion.div>
        )}

        {/* Error State */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '60px 0',
              gap: '16px',
              textAlign: 'center',
            }}
          >
            <AlertCircle size={40} style={{ color: '#c44' }} />
            <h3
              style={{
                fontFamily: '"Cormorant Garamond", Georgia, serif',
                fontSize: '24px',
                color: '#180c04',
              }}
            >
              Failed to Load Users
            </h3>
            <p
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: '13px',
                color: '#696969',
                maxWidth: '400px',
              }}
            >
              {error}. Please check your internet connection and try again.
            </p>
            <button
              onClick={() => window.location.reload()}
              style={{
                marginTop: '16px',
                padding: '12px 24px',
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: '12px',
                fontWeight: 600,
                color: '#fcfaee',
                background: '#180c04',
                border: 'none',
                borderRadius: '2px',
                cursor: 'pointer',
                letterSpacing: '1px',
                textTransform: 'uppercase',
                transition: 'background 0.3s ease',
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLButtonElement).style.background = '#c9a96e';
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLButtonElement).style.background = '#180c04';
              }}
            >
              Retry
            </button>
          </motion.div>
        )}

        {/* Users Grid */}
        {!loading && !error && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: '24px',
            }}
          >
            {filteredUsers.map((user, index) => (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
              >
                <Link
                  to={`/users/${user.id}`}
                  style={{
                    display: 'block',
                    padding: '28px',
                    background: '#f0ece0',
                    borderRadius: '2px',
                    textDecoration: 'none',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                    border: '1px solid rgba(24, 12, 4, 0.06)',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-4px)';
                    (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 12px 40px rgba(0,0,0,0.08)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';
                    (e.currentTarget as HTMLAnchorElement).style.boxShadow = 'none';
                  }}
                >
                  {/* User Header */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                    <div
                      style={{
                        width: '52px',
                        height: '52px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #c9a96e 0%, #180c04 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <User size={22} style={{ color: '#fcfaee' }} />
                    </div>
                    <div>
                      <h3
                        style={{
                          fontFamily: '"Cormorant Garamond", Georgia, serif',
                          fontSize: '20px',
                          fontWeight: 500,
                          color: '#180c04',
                          marginBottom: '2px',
                        }}
                      >
                        {user.name}
                      </h3>
                      <p
                        style={{
                          fontFamily: 'Inter, system-ui, sans-serif',
                          fontSize: '11px',
                          color: '#938977',
                          textTransform: 'uppercase',
                          letterSpacing: '1px',
                        }}
                      >
                        @{user.username}
                      </p>
                    </div>
                  </div>

                  {/* User Details */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Mail size={14} style={{ color: '#938977', flexShrink: 0 }} />
                      <span
                        style={{
                          fontFamily: 'Inter, system-ui, sans-serif',
                          fontSize: '12px',
                          color: '#696969',
                        }}
                      >
                        {user.email}
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Phone size={14} style={{ color: '#938977', flexShrink: 0 }} />
                      <span
                        style={{
                          fontFamily: 'Inter, system-ui, sans-serif',
                          fontSize: '12px',
                          color: '#696969',
                        }}
                      >
                        {user.phone}
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Building2 size={14} style={{ color: '#938977', flexShrink: 0 }} />
                      <span
                        style={{
                          fontFamily: 'Inter, system-ui, sans-serif',
                          fontSize: '12px',
                          color: '#696969',
                        }}
                      >
                        {user.company.name}
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Globe size={14} style={{ color: '#938977', flexShrink: 0 }} />
                      <span
                        style={{
                          fontFamily: 'Inter, system-ui, sans-serif',
                          fontSize: '12px',
                          color: '#696969',
                        }}
                      >
                        {user.website}
                      </span>
                    </div>
                  </div>

                  {/* View Details */}
                  <div
                    style={{
                      marginTop: '20px',
                      paddingTop: '16px',
                      borderTop: '1px solid rgba(24, 12, 4, 0.08)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'Inter, system-ui, sans-serif',
                        fontSize: '11px',
                        fontWeight: 600,
                        color: '#c9a96e',
                        letterSpacing: '1px',
                        textTransform: 'uppercase',
                      }}
                    >
                      View Profile
                    </span>
                    <span
                      style={{
                        fontFamily: 'Inter, system-ui, sans-serif',
                        fontSize: '11px',
                        color: '#938977',
                      }}
                    >
                      ID: {user.id}
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}

        {/* No Results */}
        {!loading && !error && filteredUsers.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              textAlign: 'center',
              padding: '60px 0',
            }}
          >
            <Search size={40} style={{ color: '#938977', marginBottom: '16px' }} />
            <h3
              style={{
                fontFamily: '"Cormorant Garamond", Georgia, serif',
                fontSize: '24px',
                color: '#180c04',
                marginBottom: '8px',
              }}
            >
              No Users Found
            </h3>
            <p
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: '13px',
                color: '#696969',
              }}
            >
              Try adjusting your search terms to find what you're looking for.
            </p>
          </motion.div>
        )}
      </section>
    </motion.main>
  );
}
