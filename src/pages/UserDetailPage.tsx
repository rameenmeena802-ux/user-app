import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Mail,
  MapPin,
  User,
  Loader2,
  AlertCircle,
  Briefcase,
} from 'lucide-react';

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
    bs: string;
  };
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
}

export default function UserDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setUser(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch user details');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchUser();
    }
  }, [id]);

  if (loading) {
    return (
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{
          paddingTop: '120px',
          minHeight: '100vh',
          background: '#fcfaee',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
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
          Loading user details...
        </p>
      </motion.main>
    );
  }

  if (error || !user) {
    return (
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{
          paddingTop: '120px',
          minHeight: '100vh',
          background: '#fcfaee',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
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
          User Not Found
        </h3>
        <p
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: '13px',
            color: '#696969',
            maxWidth: '400px',
          }}
        >
          {error || 'The requested user could not be found.'}
        </p>
        <Link
          to="/users"
          style={{
            marginTop: '16px',
            padding: '12px 24px',
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: '12px',
            fontWeight: 600,
            color: '#fcfaee',
            background: '#180c04',
            borderRadius: '2px',
            textDecoration: 'none',
            letterSpacing: '1px',
            textTransform: 'uppercase',
            transition: 'background 0.3s ease',
          }}
          onMouseEnter={(e) => {
            (e.target as HTMLAnchorElement).style.background = '#c9a96e';
          }}
          onMouseLeave={(e) => {
            (e.target as HTMLAnchorElement).style.background = '#180c04';
          }}
        >
          Back to Users
        </Link>
      </motion.main>
    );
  }

  return (
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      style={{ paddingTop: '120px', minHeight: '100vh', background: '#fcfaee' }}
    >
      <section style={{ maxWidth: '800px', margin: '0 auto', padding: '0 40px 80px' }}>
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          onClick={() => navigate('/users')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '40px',
            padding: '10px 0',
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: '12px',
            fontWeight: 600,
            color: '#938977',
            letterSpacing: '1px',
            textTransform: 'uppercase',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            transition: 'color 0.3s ease',
          }}
          onMouseEnter={(e) => {
            (e.target as HTMLButtonElement).style.color = '#180c04';
          }}
          onMouseLeave={(e) => {
            (e.target as HTMLButtonElement).style.color = '#938977';
          }}
        >
          <ArrowLeft size={16} />
          Back to Users
        </motion.button>

        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.8 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '28px',
            marginBottom: '48px',
            flexWrap: 'wrap',
          }}
        >
          <div
            style={{
              width: '100px',
              height: '100px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #c9a96e 0%, #180c04 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <User size={42} style={{ color: '#fcfaee' }} />
          </div>
          <div>
            <p
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: '11px',
                fontWeight: 600,
                color: '#938977',
                letterSpacing: '3px',
                textTransform: 'uppercase',
                marginBottom: '8px',
              }}
            >
              User ID: {user.id}
            </p>
            <h1
              style={{
                fontFamily: '"Cormorant Garamond", Georgia, serif',
                fontSize: 'clamp(32px, 4vw, 48px)',
                fontWeight: 400,
                color: '#180c04',
                lineHeight: 1.15,
                marginBottom: '6px',
              }}
            >
              {user.name}
            </h1>
            <p
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: '13px',
                color: '#696969',
              }}
            >
              @{user.username}
            </p>
          </div>
        </motion.div>

        {/* Info Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '20px',
          }}
        >
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            style={{
              padding: '28px',
              background: '#f0ece0',
              borderRadius: '2px',
              border: '1px solid rgba(24, 12, 4, 0.06)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <Mail size={18} style={{ color: '#c9a96e' }} />
              <h3
                style={{
                  fontFamily: '"Cormorant Garamond", Georgia, serif',
                  fontSize: '18px',
                  fontWeight: 500,
                  color: '#180c04',
                }}
              >
                Contact Info
              </h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <p
                  style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: '10px',
                    color: '#938977',
                    textTransform: 'uppercase',
                    letterSpacing: '1.5px',
                    marginBottom: '4px',
                  }}
                >
                  Email
                </p>
                <p
                  style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: '13px',
                    color: '#180c04',
                  }}
                >
                  {user.email}
                </p>
              </div>
              <div>
                <p
                  style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: '10px',
                    color: '#938977',
                    textTransform: 'uppercase',
                    letterSpacing: '1.5px',
                    marginBottom: '4px',
                  }}
                >
                  Phone
                </p>
                <p
                  style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: '13px',
                    color: '#180c04',
                  }}
                >
                  {user.phone}
                </p>
              </div>
              <div>
                <p
                  style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: '10px',
                    color: '#938977',
                    textTransform: 'uppercase',
                    letterSpacing: '1.5px',
                    marginBottom: '4px',
                  }}
                >
                  Website
                </p>
                <p
                  style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: '13px',
                    color: '#180c04',
                  }}
                >
                  {user.website}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Company Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            style={{
              padding: '28px',
              background: '#f0ece0',
              borderRadius: '2px',
              border: '1px solid rgba(24, 12, 4, 0.06)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <Briefcase size={18} style={{ color: '#c9a96e' }} />
              <h3
                style={{
                  fontFamily: '"Cormorant Garamond", Georgia, serif',
                  fontSize: '18px',
                  fontWeight: 500,
                  color: '#180c04',
                }}
              >
                Company
              </h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <p
                  style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: '10px',
                    color: '#938977',
                    textTransform: 'uppercase',
                    letterSpacing: '1.5px',
                    marginBottom: '4px',
                  }}
                >
                  Name
                </p>
                <p
                  style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: '13px',
                    color: '#180c04',
                  }}
                >
                  {user.company.name}
                </p>
              </div>
              <div>
                <p
                  style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: '10px',
                    color: '#938977',
                    textTransform: 'uppercase',
                    letterSpacing: '1.5px',
                    marginBottom: '4px',
                  }}
                >
                  Catchphrase
                </p>
                <p
                  style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: '13px',
                    color: '#180c04',
                    fontStyle: 'italic',
                  }}
                >
                  "{user.company.catchPhrase}"
                </p>
              </div>
              <div>
                <p
                  style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: '10px',
                    color: '#938977',
                    textTransform: 'uppercase',
                    letterSpacing: '1.5px',
                    marginBottom: '4px',
                  }}
                >
                  Business
                </p>
                <p
                  style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: '13px',
                    color: '#180c04',
                  }}
                >
                  {user.company.bs}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Address */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            style={{
              padding: '28px',
              background: '#f0ece0',
              borderRadius: '2px',
              border: '1px solid rgba(24, 12, 4, 0.06)',
              gridColumn: '1 / -1',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <MapPin size={18} style={{ color: '#c9a96e' }} />
              <h3
                style={{
                  fontFamily: '"Cormorant Garamond", Georgia, serif',
                  fontSize: '18px',
                  fontWeight: 500,
                  color: '#180c04',
                }}
              >
                Address
              </h3>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '14px',
              }}
            >
              <div>
                <p
                  style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: '10px',
                    color: '#938977',
                    textTransform: 'uppercase',
                    letterSpacing: '1.5px',
                    marginBottom: '4px',
                  }}
                >
                  Street
                </p>
                <p
                  style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: '13px',
                    color: '#180c04',
                  }}
                >
                  {user.address.street}, {user.address.suite}
                </p>
              </div>
              <div>
                <p
                  style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: '10px',
                    color: '#938977',
                    textTransform: 'uppercase',
                    letterSpacing: '1.5px',
                    marginBottom: '4px',
                  }}
                >
                  City
                </p>
                <p
                  style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: '13px',
                    color: '#180c04',
                  }}
                >
                  {user.address.city}
                </p>
              </div>
              <div>
                <p
                  style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: '10px',
                    color: '#938977',
                    textTransform: 'uppercase',
                    letterSpacing: '1.5px',
                    marginBottom: '4px',
                  }}
                >
                  Zipcode
                </p>
                <p
                  style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: '13px',
                    color: '#180c04',
                  }}
                >
                  {user.address.zipcode}
                </p>
              </div>
              <div>
                <p
                  style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: '10px',
                    color: '#938977',
                    textTransform: 'uppercase',
                    letterSpacing: '1.5px',
                    marginBottom: '4px',
                  }}
                >
                  Coordinates
                </p>
                <p
                  style={{
                    fontFamily: 'Inter, system-ui, sans-serif',
                    fontSize: '13px',
                    color: '#180c04',
                  }}
                >
                  {user.address.geo.lat}, {user.address.geo.lng}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.main>
  );
}
