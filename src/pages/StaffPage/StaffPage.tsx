import './StaffPage.css'
import { Info } from 'lucide-react'
import { useEffect } from 'react'

interface StaffMember {
  username: string;
  role: string;
  category: string;
}

const STAFF_MEMBERS: StaffMember[] = [
  // mng
  { username: 'noodlesoup', role: 'Community Manager', category: 'Management' },
  { username: 'George_C', role: 'Game Producer', category: 'Management' },
  { username: '-LittleMin', role: 'Social Media Manager', category: 'Management' },
  { username: 'Alyx_staff', role: 'Global Community Manager', category: 'Management' },
  { username: 'Guaja', role: 'Community Director', category: 'Management' },
  { username: 'Olsoweir', role: 'Social Media Director', category: 'Management' },
  { username: 'Muumiopappa', role: 'Product Director', category: 'Management' },

  // dev
  { username: 'Macklebee', role: 'Software Developer', category: 'Development' },
  { username: 'zygomathicus', role: 'Software Developer', category: 'Development' },
  { username: 'TeppoCom', role: 'Client Dev', category: 'Development' },
  { username: 'brown11', role: 'NFT QA Engineer', category: 'Development' },

  // creative
  { username: 'sparkaro', role: 'Graphic Designer', category: 'Creative' },
  { username: 'munkkiskunkki', role: 'Production Artist', category: 'Creative' },
  { username: 'ilmariihhh', role: 'Growth Marketing Specialist', category: 'Creative' },
  { username: 'kukuyit', role: 'Design Lead', category: 'Creative' },
  { username: 'frogbiscuit', role: 'Production Game Artist', category: 'Creative' },

  // comm
  { username: 'Gentleteapot', role: 'Community Staff', category: 'Community' },
  { username: 'Poppuli', role: 'NFT Community Coordinator', category: 'Community' },
  { username: 'istanbul', role: 'Community Staff', category: 'Community' },
  { username: 'Wowin', role: 'Community Staff', category: 'Community' },
  { username: 'abcdTheTired', role: 'Community Staff', category: 'Community' },
  { username: 'Stronghandle', role: 'Community Staff', category: 'Community' },
  { username: 'WaltzMatilda', role: 'Project Staff', category: 'Community' },
  { username: 'Dalmia', role: 'Social Media Coordinator', category: 'Community' },
  { username: 'E1ffel', role: 'Community Staff', category: 'Community' },
  { username: 'Attal1a', role: 'Community Staff', category: 'Community' },
  { username: 'Huntermain', role: 'Community Staff', category: 'Community' },
  { username: 'Morgaine', role: 'LiveOps Coordinator', category: 'Community' },
  { username: 'Nenetl', role: 'Community Staff', category: 'Community' },
];

export default function StaffPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const getAvatarUrl = (username: string) => {
    return `https://www.habbo.com/habbo-imaging/avatarimage?user=${username}&action=std&direction=3&head_direction=3&gesture=std&size=m&headonly=1`;
  };

  const categories = ['Management', 'Development', 'Creative', 'Community'];

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'Management': return '#5E2B2B';
      case 'Development': return '#44355E';
      case 'Creative': return '#2D425E';
      case 'Community': return '#5E4226';
      default: return '#374151';
    }
  };

  return (
    <div className="staff-page">
      <div className="main-container">

        <div className="content-left">
          <div className="staff-header-section">
            <h1>HABBO STAFF</h1>
          </div>

          <div className="staff-groups">
            {categories.map(category => (
              <div className="staff-category-box" key={category}>
                <div className="category-header" style={{ backgroundColor: getCategoryColor(category) }}>
                  <span>{category.toUpperCase()}</span>
                  <div className="staff-badge-icon">
                    <img src="https://images.habbo.com/c_images/album1584/ADM.png" alt="Staff Badge" />
                  </div>
                </div>
                <div className="staff-grid">
                  {STAFF_MEMBERS.filter(s => s.category === category).map(staff => (
                    <div className="staff-card" key={staff.username}>
                      <div className="staff-avatar-container">
                        <img src={getAvatarUrl(staff.username)} alt={staff.username} />
                      </div>
                      <div className="staff-info">
                        <span className="staff-name">{staff.username}</span>
                        <span className="staff-role">{staff.role}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="content-right">

          <div className="section-header">
            <h2 className="section-title">ABOUT HABBO STAFF</h2>
          </div>
          <div className="sidebar-box info-box">
            <p className="sidebar-info-text">
              Habbo Staff are people who work for Sulake in specific roles to ensure users have a smooth experience on Habbo.
              Habbo staff jobs in the past have typically involved managing hotels, moderating chat, handling finances,
              developing new functions and items, and working on advertising and PR.
            </p>
          </div>

          <div className="section-header" style={{ marginTop: '30px' }}>
            <h2 className="section-title">STAFF RECOGNITION</h2>
          </div>
          <div className="sidebar-box recognition-box">
            <div className="recognition-content">
              <img src="https://images.habbo.com/c_images/album1584/ADM.png" alt="Staff Badge" className="side-badge" />
              <p className="sidebar-info-text">
                Always look for the official Staff Badge to identify real Sulake employees.
                Staff will never ask for your password!
              </p>
            </div>
          </div>

          <div className="section-header" style={{ marginTop: '30px' }}>
            <h2 className="section-title">PARENTS' GUIDE</h2>
          </div>
          <div className="sidebar-box recognition-box" style={{ marginTop: '20px' }}>
            <div className="recognition-content">
              <Info size={32} color="#2D4F5E" />
              <p className="sidebar-info-text">
                Got questions regarding our user protection policies? Check the <a href="https://help.habbo.com/hc/en-us/sections/204788228-Information-for-Parents" target="_blank" rel="noopener noreferrer" style={{ color: '#2D4F5E', fontWeight: 'bold' }}>Parents' Guide</a>.
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  )
}
