import React from 'react';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  BarChart3, 
  Settings, 
  ChevronRight,
  Plus,
  HelpCircle,
  Bell,
  Search,
  Sparkles
} from 'lucide-react';

const CampaignDashboard = () => {
  return (
    <div style={{ display: 'flex', width: '100%', flex: 1, background: '#F4F6F8' }}>
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo">
            <Package size={24} color="#6D4AFF" />
            <span>PrintBase</span>
          </div>
        </div>

        <div className="shop-ready">
          <p className="shop-ready-title">Your shop is almost ready!</p>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: '45%' }}></div>
          </div>
          <span className="progress-text">4/9 steps completed</span>
        </div>

        <nav className="sidebar-nav">
          <a href="#" className="nav-item">
            <div className="nav-left">
              <LayoutDashboard size={20} />
              <span>Home</span>
            </div>
          </a>
          <a href="#" className="nav-item active">
            <div className="nav-left">
              <Package size={20} />
              <span>Campaigns</span>
            </div>
            <ChevronRight size={16} />
          </a>
          <div className="sub-nav">
            <a href="#" className="sub-nav-item active">All campaigns</a>
            <a href="#" className="sub-nav-item">Product feeds</a>
          </div>
          <a href="#" className="nav-item">
            <div className="nav-left">
              <ShoppingCart size={20} />
              <span>Orders</span>
            </div>
          </a>
          <a href="#" className="nav-item">
            <div className="nav-left">
              <Users size={20} />
              <span>Customers</span>
            </div>
          </a>
          <a href="#" className="nav-item">
            <div className="nav-left">
              <BarChart3 size={20} />
              <span>Analytics</span>
            </div>
          </a>
          <a href="#" className="nav-item">
            <div className="nav-left">
              <Settings size={20} />
              <span>Settings</span>
            </div>
          </a>
        </nav>

        <div className="sidebar-footer">
          <div className="user-profile">
            <img 
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&auto=format&fit=crop" 
              className="avatar" 
              alt="User avatar" 
            />
            <div className="user-info">
              <span className="user-name">Nguyen Van Toan</span>
              <span className="user-shop">toan-pod-store.pb</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        <header className="main-header">
          <div>
            <h1>Campaigns</h1>
            <nav style={{ display: 'flex', gap: '4px', fontSize: '13px', color: '#5C6A7B', marginTop: '4px' }}>
              <span>Home</span> / <span>Campaigns</span> / <span style={{ color: '#1A1C1E' }}>All campaigns</span>
            </nav>
          </div>
          <div className="header-actions">
            <button className="btn btn-outline">Export</button>
            <button className="btn btn-primary" style={{ background: '#2CB6FF', borderColor: '#2CB6FF' }}>
              <Plus size={16} />
              Create campaign
            </button>
          </div>
        </header>

        <div className="page-content">
          <div className="card">
            <div className="tabs">
              <div className="tab active">All</div>
              <div className="tab">Launching</div>
              <div className="tab">Available</div>
              <div className="tab">Draft</div>
              <div className="tab">Failed</div>
            </div>

            <div className="filters-bar">
              <div className="search-input-wrapper">
                <Search size={18} />
                <input type="text" className="search-input" placeholder="Search by campaign name..." />
              </div>
              <button className="btn btn-outline">
                Source
              </button>
            </div>

            <table className="data-table">
              <thead>
                <tr>
                  <th style={{ width: '40px' }}><div className="custom-checkbox"></div></th>
                  <th>Campaign</th>
                  <th>Status</th>
                  <th>Catalog</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ background: '#F8FBFF' }}>
                  <td><div className="custom-checkbox"></div></td>
                  <td>
                    <div className="campaign-cell">
                      <div className="thumbnail">
                        <img src="/assets/Tải lên thành công.png" alt="Thumbnail" />
                      </div>
                      <div className="campaign-info">
                        <span className="campaign-name">Personalized T-shirt for Mom</span>
                        <div style={{ display: 'flex', gap: '4px' }}>
                          <span className="ai-icon-small">
                            <Sparkles size={8} />
                            AI
                          </span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="status-badge launching">
                      <Sparkles size={12} className="ai-sparkle" />
                      Launching
                    </div>
                  </td>
                  <td>T-shirts / Unisex</td>
                  <td>
                    <div className="actions-cell">
                      <button className="action-btn">Edit</button>
                      <button className="icon-button"><Bell size={16} /></button>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td><div className="custom-checkbox"></div></td>
                  <td>
                    <div className="campaign-cell">
                      <div className="thumbnail">
                         <div className="thumbnail-placeholder"><Package /></div>
                      </div>
                      <div className="campaign-info">
                        <span className="campaign-name">New Year Coffee Mug</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="status-badge draft">Draft</div>
                  </td>
                  <td>Mugs / Ceramic</td>
                  <td>
                    <div className="actions-cell">
                      <button className="action-btn">Edit</button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        
        {/* Help Bubble - usually at bottom right */}
        <div style={{ position: 'absolute', bottom: '24px', right: '24px', width: '48px', height: '48px', background: '#3b2880', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
          <HelpCircle size={24} />
        </div>
      </main>
    </div>
  );
};

export default CampaignDashboard;
