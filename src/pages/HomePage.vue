<template>
  <div class="dashboard">
    <!-- 사이드바 -->
    <div class="sidebar">
      <div class="sidebar-header">
        <div class="logo">
          <div class="logo-icon"></div>
          <span class="logo-text">Orbit 워크스페이스</span>
          <span class="dropdown">▼</span>
        </div>
        <p class="copyright">copyright © 2025 all rights</p>
      </div>
      
      <nav class="sidebar-menu">
        <router-link to="/" class="menu-item active">
          <span class="menu-icon">🏠</span>
          <span class="menu-text">홈</span>
        </router-link>
        
        <router-link to="/schedule" class="menu-item">
          <span class="menu-icon">📅</span>
          <span class="menu-text">내 일정</span>
        </router-link>
        
        <router-link to="/chat" class="menu-item">
          <span class="menu-icon">💬</span>
          <span class="menu-text">채팅</span>
        </router-link>
        
        <router-link to="/documents" class="menu-item">
          <span class="menu-icon">📁</span>
          <span class="menu-text">문서함</span>
        </router-link>
        
        <router-link to="/projects" class="menu-item">
          <span class="menu-icon">📋</span>
          <span class="menu-text">프로젝트</span>
          <span class="dropdown">▼</span>
        </router-link>
      </nav>
      
      <div class="sidebar-footer">
        <div class="storage-info">
          <div class="storage-icon"></div>
          <span>스토리지 사용량</span>
        </div>
        <div class="storage-bar">
          <div class="storage-progress"></div>
        </div>
        <div class="storage-text">4.8GB/10GB</div>
      </div>
    </div>

    <!-- 헤더 -->
    <header class="header">
      <div class="search-container">
        <input type="text" class="search-input" placeholder="검색" />
        <span class="search-icon">🔍</span>
      </div>
      
      <div class="header-actions">
        <div class="notification-bell" @click="toggleNotifications">
          <span class="bell-icon">🔔</span>
          <span v-if="notificationCount > 0" class="notification-badge">{{ notificationCount }}</span>
        </div>
      </div>
    </header>

    <!-- 메인 컨텐츠 -->
    <main class="main-content">
      <div class="page-header">
        <h1 class="page-title">오늘의 일정</h1>
        <p class="page-subtitle">적을 거 있으면 적으십쇼</p>
      </div>
      
      <!-- 프로젝트 일정 카드 -->
      <div class="project-schedule-card">
        <div class="card-header">
          <h2>프로젝트 일정</h2>
          <button class="add-button">+ 프로젝트 추가</button>
        </div>
        
        <div class="timeline">
          <div class="timeline-axis">
            <span>9월</span>
            <span>10월</span>
            <span>11월</span>
            <span>12월</span>
          </div>
          
          <div class="current-line"></div>
          
          <div class="project-bars">
            <div class="project-bar">
              <div class="bar-background"></div>
              <div class="bar-progress" style="width: 75%"></div>
              <span class="project-name">한화시스템 일정관리 웹서비스 MVP 개발</span>
              <span class="project-dates">9/1 - 11/15</span>
              <span class="progress-text">75%</span>
            </div>
            
            <div class="project-bar">
              <div class="bar-background"></div>
              <div class="bar-progress" style="width: 45%"></div>
              <span class="project-name">인프런 강의 플랫폼 개발</span>
              <span class="project-dates">9/15 - 12/30</span>
              <span class="progress-text">45%</span>
            </div>
            
            <div class="project-bar">
              <div class="bar-background"></div>
              <div class="bar-progress" style="width: 20%"></div>
              <span class="project-name">React Native 모바일 앱 개발</span>
              <span class="project-dates">10/1 - 12/15</span>
              <span class="progress-text">20%</span>
            </div>
            
            <div class="project-bar">
              <div class="bar-background"></div>
              <div class="bar-progress" style="width: 5%"></div>
              <span class="project-name">AI 챗봇 서비스 구축</span>
              <span class="project-dates">11/1 - 1/15</span>
              <span class="progress-text">5%</span>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- 알림 드롭다운 -->
    <div v-if="showNotifications" class="notification-dropdown">
      <div class="notification-header">
        <h3>알림</h3>
        <button @click="markAllAsRead" class="mark-all-read">모두 읽음</button>
      </div>
      
      <div class="notification-list">
        <div 
          v-for="notification in notifications" 
          :key="notification.id"
          class="notification-item"
          :class="{ unread: !notification.read }"
          @click="markAsRead(notification.id)"
        >
          <div class="notification-icon">{{ notification.icon }}</div>
          <div class="notification-content">
            <h4>{{ notification.title }}</h4>
            <p>{{ notification.message }}</p>
            <span class="notification-time">{{ notification.time }}</span>
          </div>
        </div>
      </div>
      
      <div class="notification-footer">
        <router-link to="/notifications" class="view-all">모든 알림 보기</router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HomePage',
  data() {
    return {
      showNotifications: false,
      notificationCount: 3,
      notifications: [
        {
          id: 1,
          title: '새로운 프로젝트 할당',
          message: '한화시스템 일정관리 웹서비스 MVP 개발 프로젝트에 할당되었습니다.',
          time: '2시간 전',
          icon: '📋',
          read: false
        },
        {
          id: 2,
          title: '미팅 일정 변경',
          message: '내일 오전 10시 팀 미팅이 오후 2시로 변경되었습니다.',
          time: '4시간 전',
          icon: '📅',
          read: false
        },
        {
          id: 3,
          title: '문서 업데이트',
          message: '프로젝트 요구사항 문서가 업데이트되었습니다.',
          time: '1일 전',
          icon: '📄',
          read: true
        }
      ]
    }
  },
  methods: {
    toggleNotifications() {
      this.showNotifications = !this.showNotifications
    },
    markAsRead(id) {
      const notification = this.notifications.find(n => n.id === id)
      if (notification && !notification.read) {
        notification.read = true
        this.notificationCount--
      }
    },
    markAllAsRead() {
      this.notifications.forEach(notification => {
        if (!notification.read) {
          notification.read = true
        }
      })
      this.notificationCount = 0
    }
  }
}
</script>

<style scoped>
.dashboard {
  display: flex;
  min-height: 100vh;
  background: #F5F5F5;
}

/* 사이드바 */
.sidebar {
  width: 280px;
  background: #2A2828;
  color: #FDF5EB;
  display: flex;
  flex-direction: column;
  position: fixed;
  height: 100vh;
  left: 0;
  top: 0;
  z-index: 1000;
}

.sidebar-header {
  padding: 20px;
  border-bottom: 1px solid rgba(253, 245, 235, 0.1);
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.logo-icon {
  width: 20px;
  height: 20px;
  background: #FFDD44;
  border-radius: 4px;
}

.logo-text {
  font-weight: 800;
  font-size: 20px;
  line-height: 24px;
}

.dropdown {
  font-size: 16px;
  color: #FDF5EB;
}

.copyright {
  font-size: 10px;
  color: #888888;
  margin: 0;
}

.sidebar-menu {
  flex: 1;
  padding: 20px;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  margin-bottom: 8px;
  border-radius: 8px;
  text-decoration: none;
  color: #FDF5EB;
  font-weight: 800;
  font-size: 16px;
  transition: all 0.3s ease;
}

.menu-item.active {
  background: rgba(255, 221, 68, 0.2);
}

.menu-item:hover {
  background: rgba(255, 221, 68, 0.1);
}

.sidebar-footer {
  padding: 20px;
  border-top: 1px solid rgba(253, 245, 235, 0.1);
}

.storage-info {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
  font-weight: 800;
  font-size: 12px;
}

.storage-icon {
  width: 12px;
  height: 12px;
  background: #FFDD44;
  border-radius: 6px;
}

.storage-bar {
  height: 6px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 3px;
  margin-bottom: 8px;
}

.storage-progress {
  height: 100%;
  width: 48%;
  background: #FFDD44;
  border-radius: 3px;
}

.storage-text {
  font-size: 10px;
  color: #CCCCCC;
}

/* 헤더 */
.header {
  position: fixed;
  top: 0;
  left: 280px;
  right: 0;
  height: 83px;
  background: #F5F5F5;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  z-index: 999;
}

.search-container {
  position: relative;
  width: 400px;
}

.search-input {
  width: 100%;
  height: 42px;
  padding: 0 20px 0 50px;
  border: 1px solid #DDDDDD;
  border-radius: 25px;
  background: #FFFFFF;
  font-size: 14px;
  color: #757575;
}

.search-icon {
  position: absolute;
  left: 17px;
  top: 50%;
  transform: translateY(-50%);
  color: #888888;
  font-size: 16px;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 20px;
}

.notification-bell {
  position: relative;
  width: 39px;
  height: 38px;
  background: #F5F5F5;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
}

.notification-bell:hover {
  background: #E0E0E0;
}

.bell-icon {
  font-size: 18px;
  color: #2A2828;
}

.notification-badge {
  position: absolute;
  top: -5px;
  right: -5px;
  background: #FF4444;
  color: white;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: bold;
}

/* 메인 컨텐츠 */
.main-content {
  margin-left: 280px;
  margin-top: 83px;
  padding: 30px;
  min-height: calc(100vh - 83px);
}

.page-header {
  margin-bottom: 30px;
}

.page-title {
  font-size: 28px;
  font-weight: 800;
  color: #1C0F0F;
  margin-bottom: 10px;
}

.page-subtitle {
  font-size: 16px;
  font-weight: 700;
  color: #666666;
}

/* 프로젝트 일정 카드 */
.project-schedule-card {
  background: #FFFFFF;
  border-radius: 15px;
  padding: 30px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  margin-bottom: 30px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.card-header h2 {
  font-size: 20px;
  font-weight: 700;
  color: #1C0F0F;
}

.add-button {
  background: #2A2828;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 10px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.add-button:hover {
  background: #1A1A1A;
}

.timeline {
  position: relative;
}

.timeline-axis {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
  font-size: 10px;
  color: #666666;
}

.current-line {
  position: absolute;
  left: 280px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: #FF4444;
  border: 2px dashed #FF4444;
  z-index: 1;
}

.current-line::before {
  content: '오늘';
  position: absolute;
  top: -25px;
  left: -15px;
  font-size: 10px;
  color: #FF4444;
}

.project-bars {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.project-bar {
  position: relative;
  height: 20px;
  margin-bottom: 30px;
}

.bar-background {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 20px;
  background: #E9ECEF;
  border-radius: 4px;
}

.bar-progress {
  position: absolute;
  top: 0;
  left: 0;
  height: 20px;
  background: #28A745;
  border-radius: 4px;
  transition: width 0.3s ease;
}

.project-bar:nth-child(2) .bar-progress {
  background: #FFC107;
}

.project-bar:nth-child(3) .bar-progress {
  background: #17A2B8;
}

.project-bar:nth-child(4) .bar-progress {
  background: #6F42C1;
}

.project-name {
  position: absolute;
  top: -25px;
  left: 5px;
  font-size: 11px;
  font-weight: 600;
  color: #FFFFFF;
  z-index: 2;
}

.project-dates {
  position: absolute;
  top: 25px;
  left: 5px;
  font-size: 9px;
  color: #666666;
}

.progress-text {
  position: absolute;
  top: -25px;
  right: 5px;
  font-size: 12px;
  font-weight: 700;
  color: #000000;
  z-index: 2;
}

/* 알림 드롭다운 */
.notification-dropdown {
  position: absolute;
  top: 100%;
  right: 20px;
  width: 400px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
  z-index: 1001;
  max-height: 500px;
  overflow-y: auto;
}

.notification-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid #E0E0E0;
}

.notification-header h3 {
  font-size: 18px;
  font-weight: 700;
  color: #1C0F0F;
}

.mark-all-read {
  background: none;
  border: none;
  color: #666666;
  font-size: 14px;
  cursor: pointer;
  text-decoration: underline;
}

.notification-list {
  max-height: 300px;
  overflow-y: auto;
}

.notification-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px 20px;
  border-bottom: 1px solid #F0F0F0;
  cursor: pointer;
  transition: background 0.2s ease;
}

.notification-item:hover {
  background: #F8F9FA;
}

.notification-item.unread {
  background: #F0F8FF;
  border-left: 4px solid #007BFF;
}

.notification-icon {
  font-size: 20px;
  margin-top: 2px;
}

.notification-content {
  flex: 1;
}

.notification-content h4 {
  font-size: 14px;
  font-weight: 600;
  color: #1C0F0F;
  margin-bottom: 4px;
}

.notification-content p {
  font-size: 12px;
  color: #666666;
  margin-bottom: 4px;
  line-height: 1.4;
}

.notification-time {
  font-size: 11px;
  color: #999999;
}

.notification-footer {
  padding: 16px 20px;
  border-top: 1px solid #E0E0E0;
  text-align: center;
}

.view-all {
  color: #007BFF;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
}

.view-all:hover {
  text-decoration: underline;
}
</style>
