import React, { useState } from 'react';
import './PermissionPage.css';

interface Permission {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  icon: string;
}

const PermissionPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [permissions, setPermissions] = useState<Permission[]>([
    {
      id: 'project-create',
      name: '프로젝트 생성',
      description: '새로운 프로젝트를 생성할 수 있는 권한을 허용합니다.',
      enabled: false,
      icon: 'project-create'
    },
    {
      id: 'member-invite',
      name: '회원초대',
      description: '새로운 멤버를 워크스페이스에 초대할 수 있는 권한을 허용합니다.',
      enabled: false,
      icon: 'member-invite'
    },
    {
      id: 'sun-create',
      name: '태양생성',
      description: '새로운 태양을 생성할 수 있는 권한을 허용합니다.',
      enabled: false,
      icon: 'sun-create'
    },
    {
      id: 'stone-create',
      name: '스톤생성',
      description: '새로운 스톤을 생성할 수 있는 권한을 허용합니다.',
      enabled: false,
      icon: 'stone-create'
    },
    {
      id: 'user-group-add',
      name: '사용자 그룹 추가',
      description: '새로운 사용자 그룹을 추가할 수 있는 권한을 허용합니다.',
      enabled: false,
      icon: 'user-group-add'
    },
    {
      id: 'sun-file-view',
      name: '태양별 파일 조회',
      description: '태양별로 파일을 조회할 수 있는 권한을 허용합니다.',
      enabled: false,
      icon: 'sun-file-view'
    },
    {
      id: 'stone-file-view',
      name: '스톤별 파일 조회',
      description: '스톤별로 파일을 조회할 수 있는 권한을 허용합니다.',
      enabled: false,
      icon: 'stone-file-view'
    },
    {
      id: 'workspace-file-view',
      name: '워크스페이스 파일 조회',
      description: '워크스페이스의 모든 파일을 조회할 수 있는 권한을 허용합니다.',
      enabled: false,
      icon: 'workspace-file-view'
    },
    {
      id: 'report-view',
      name: '리포트 조회',
      description: '리포트를 조회할 수 있는 권한을 허용합니다.',
      enabled: false,
      icon: 'report-view'
    }
  ]);

  const togglePermission = (id: string) => {
    setPermissions(prev => 
      prev.map(permission => 
        permission.id === id 
          ? { ...permission, enabled: !permission.enabled }
          : permission
      )
    );
  };

  const clearAllPermissions = () => {
    setPermissions(prev => 
      prev.map(permission => ({ ...permission, enabled: false }))
    );
  };

  const filteredPermissions = permissions.filter(permission =>
    permission.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    permission.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="permission-page">
      {/* 탭 네비게이션 */}
      <div className="tab-navigation">
        <div className="tab active">권한</div>
      </div>

      {/* 검색 바 */}
      <div className="search-section">
        <div className="search-container">
          <input 
            type="text" 
            placeholder="권한 검색" 
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <span className="search-icon">🔍</span>
        </div>
      </div>

      {/* 권한 섹션 */}
      <div className="permissions-section">
        <div className="section-header">
          <h2 className="section-title">시스템 권한</h2>
          <button 
            className="clear-button"
            onClick={clearAllPermissions}
          >
            권한 지우기
          </button>
        </div>

        <div className="permissions-list">
          {filteredPermissions.map((permission) => (
            <div key={permission.id} className="permission-item">
              <div className="permission-icon">
                <img 
                  src={`/svg/${permission.icon}.svg`} 
                  alt={permission.name}
                  className="icon"
                />
              </div>
              <div className="permission-content">
                <h3 className="permission-name">{permission.name}</h3>
                <p className="permission-description">{permission.description}</p>
              </div>
              <div className="permission-toggle">
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={permission.enabled}
                    onChange={() => togglePermission(permission.id)}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PermissionPage;
