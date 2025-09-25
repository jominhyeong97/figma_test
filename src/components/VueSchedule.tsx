import React from 'react'
import './VueSchedule.css'

const VueSchedule: React.FC = () => {
  return (
    <div className="relative min-h-screen cosmic-bg">
      <div className="relative z-10">
        <div className="px-6 py-8">
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-xl flex items-center justify-center pulse-glow">
              <span className="text-white text-2xl">🌌</span>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">Vue.js 우주 일정 관리</h1>
              <p className="text-gray-300">새로 만든 밝고 아름다운 일정 관리 페이지</p>
            </div>
          </div>
        </div>
        
        <div className="vue-schedule-wrapper">
          <div className="schedule-page">
            {/* 별빛 배경 */}
            <div className="star-field"></div>
            
            {/* 사이드바 */}
            <div className="sidebar">
              <div className="sidebar-header">
                <h1 className="sidebar-title">🌌 Orbit</h1>
                <p className="sidebar-subtitle">우주 일정 관리</p>
              </div>
              
              <nav className="sidebar-menu">
                <a href="#" className="menu-item active">
                  <span className="menu-icon">🏠</span>
                  <span>홈</span>
                </a>
                
                <a href="#" className="menu-item">
                  <span className="menu-icon">📅</span>
                  <span>일정 관리</span>
                </a>
                
                <a href="#" className="menu-item">
                  <span className="menu-icon">🚀</span>
                  <span>프로젝트</span>
                </a>
                
                <a href="#" className="menu-item">
                  <span className="menu-icon">👤</span>
                  <span>마이페이지</span>
                </a>
              </nav>
              
              <div className="sidebar-footer">
                <div className="status-indicator">
                  <div className="status-dot"></div>
                  <span>우주 연결됨</span>
                </div>
              </div>
            </div>
            
            {/* 메인 컨텐츠 */}
            <div className="main-content">
              {/* 밝은 헤더 레이어 */}
              <div className="schedule-header">
                <div className="header-content">
                  <h1>🌌 우주 일정 관리</h1>
                  <p>프로젝트를 우주 행성처럼 시각화하여 관리하세요</p>
                  <div className="header-stats">
                    <div className="stat-card">
                      <div className="stat-icon">📅</div>
                      <div className="stat-info">
                        <span className="stat-number">7</span>
                        <span className="stat-label">총 프로젝트</span>
                      </div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-icon">🚀</div>
                      <div className="stat-info">
                        <span className="stat-number">1</span>
                        <span className="stat-label">완료된 작업</span>
                      </div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-icon">⏰</div>
                      <div className="stat-info">
                        <span className="stat-number">4</span>
                        <span className="stat-label">진행 중</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* 메인 컨텐츠 영역 */}
              <div className="content-wrapper">
                {/* 왼쪽 패널 - 프로젝트 트리 */}
                <div className="left-panel">
                  <div className="panel-header">
                    <h3>🌍 프로젝트 우주</h3>
                    <div className="tree-controls">
                      <button className="control-btn">🔄 초기화</button>
                      <button className="control-btn">🔍+ 확대</button>
                      <button className="control-btn">🔍- 축소</button>
                    </div>
                  </div>
                  
                  <div className="project-tree-container">
                    <div className="project-tree">
                      <svg className="tree-svg">
                        {/* D3.js로 생성될 프로젝트 트리 */}
                        <circle cx="200" cy="200" r="40" fill="#FDF5EB" className="project-node sun" />
                        <text x="200" y="205" textAnchor="middle" className="project-label">Orbit 플랫폼</text>
                        
                        <circle cx="100" cy="150" r="25" fill="#5F84EC" className="project-node planet completed" />
                        <text x="100" y="155" textAnchor="middle" className="project-label">인증 시스템</text>
                        
                        <circle cx="300" cy="150" r="25" fill="#AA8EB9" className="project-node planet in-progress" />
                        <text x="300" y="155" textAnchor="middle" className="project-label">프로젝트 관리</text>
                        
                        <circle cx="150" cy="300" r="25" fill="#AA8EB9" className="project-node planet in-progress" />
                        <text x="150" y="305" textAnchor="middle" className="project-label">일정 관리</text>
                        
                        <circle cx="250" cy="300" r="25" fill="#283E80" className="project-node planet delayed" />
                        <text x="250" y="305" textAnchor="middle" className="project-label">실시간 채팅</text>
                        
                        {/* 연결선 */}
                        <line x1="200" y1="160" x2="100" y2="125" stroke="rgba(253, 245, 235, 0.3)" strokeWidth="2" className="project-line" />
                        <line x1="200" y1="160" x2="300" y2="125" stroke="rgba(253, 245, 235, 0.3)" strokeWidth="2" className="project-line" />
                        <line x1="200" y1="240" x2="150" y2="275" stroke="rgba(253, 245, 235, 0.3)" strokeWidth="2" className="project-line" />
                        <line x1="200" y1="240" x2="250" y2="275" stroke="rgba(253, 245, 235, 0.3)" strokeWidth="2" className="project-line" />
                      </svg>
                    </div>
                  </div>
                </div>
                
                {/* 오른쪽 패널 - 일정 정보 */}
                <div className="right-panel">
                  <div className="panel-header">
                    <h3>📋 일정 상세</h3>
                    <button className="add-btn">
                      <span>➕</span> 새 일정 추가
                    </button>
                  </div>
                  
                  {/* 일정 목록 */}
                  <div className="schedule-list">
                    <div className="schedule-item status-upcoming">
                      <div className="schedule-header-item">
                        <div className="schedule-icon">🚀</div>
                        <div className="schedule-info">
                          <h4>우주 정거장 회의</h4>
                          <p>월간 프로젝트 진행 상황 점검</p>
                        </div>
                        <div className="schedule-status">
                          <span className="status-badge status-upcoming">예정</span>
                        </div>
                      </div>
                      <div className="schedule-details">
                        <div className="detail-item">
                          <span className="detail-label">📅 날짜:</span>
                          <span className="detail-value">2024-01-15</span>
                        </div>
                        <div className="detail-item">
                          <span className="detail-label">⏰ 시간:</span>
                          <span className="detail-value">09:00 - 10:00</span>
                        </div>
                        <div className="detail-item">
                          <span className="detail-label">👥 담당자:</span>
                          <span className="detail-value">김오빗</span>
                        </div>
                        <div className="detail-item">
                          <span className="detail-label">🎯 우선순위:</span>
                          <span className="detail-value priority priority-high">높음</span>
                        </div>
                      </div>
                      <div className="schedule-progress">
                        <div className="progress-bar">
                          <div className="progress-fill" style={{ width: '0%' }}></div>
                        </div>
                        <span className="progress-text">0% 완료</span>
                      </div>
                    </div>

                    <div className="schedule-item status-in-progress">
                      <div className="schedule-header-item">
                        <div className="schedule-icon">🌌</div>
                        <div className="schedule-info">
                          <h4>은하계 프로젝트 검토</h4>
                          <p>새로운 기능 개발 검토 및 피드백</p>
                        </div>
                        <div className="schedule-status">
                          <span className="status-badge status-in-progress">진행중</span>
                        </div>
                      </div>
                      <div className="schedule-details">
                        <div className="detail-item">
                          <span className="detail-label">📅 날짜:</span>
                          <span className="detail-value">2024-01-15</span>
                        </div>
                        <div className="detail-item">
                          <span className="detail-label">⏰ 시간:</span>
                          <span className="detail-value">14:00 - 15:30</span>
                        </div>
                        <div className="detail-item">
                          <span className="detail-label">👥 담당자:</span>
                          <span className="detail-value">박개발</span>
                        </div>
                        <div className="detail-item">
                          <span className="detail-label">🎯 우선순위:</span>
                          <span className="detail-value priority priority-medium">보통</span>
                        </div>
                      </div>
                      <div className="schedule-progress">
                        <div className="progress-bar">
                          <div className="progress-fill" style={{ width: '65%' }}></div>
                        </div>
                        <span className="progress-text">65% 완료</span>
                      </div>
                    </div>

                    <div className="schedule-item status-completed">
                      <div className="schedule-header-item">
                        <div className="schedule-icon">🎨</div>
                        <div className="schedule-info">
                          <h4>우주선 디자인 완료</h4>
                          <p>UI/UX 디자인 작업 완료 및 리뷰</p>
                        </div>
                        <div className="schedule-status">
                          <span className="status-badge status-completed">완료</span>
                        </div>
                      </div>
                      <div className="schedule-details">
                        <div className="detail-item">
                          <span className="detail-label">📅 날짜:</span>
                          <span className="detail-value">2024-01-14</span>
                        </div>
                        <div className="detail-item">
                          <span className="detail-label">⏰ 시간:</span>
                          <span className="detail-value">11:00 - 12:00</span>
                        </div>
                        <div className="detail-item">
                          <span className="detail-label">👥 담당자:</span>
                          <span className="detail-value">최디자인</span>
                        </div>
                        <div className="detail-item">
                          <span className="detail-label">🎯 우선순위:</span>
                          <span className="detail-value priority priority-medium">보통</span>
                        </div>
                      </div>
                      <div className="schedule-progress">
                        <div className="progress-bar">
                          <div className="progress-fill" style={{ width: '100%' }}></div>
                        </div>
                        <span className="progress-text">100% 완료</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default VueSchedule
