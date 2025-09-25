<template>
  <div class="notification-page">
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
        <router-link to="/" class="menu-item">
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
        <div class="notification-bell">
          <span class="bell-icon">🔔</span>
          <span v-if="unreadCount > 0" class="notification-badge">{{ unreadCount }}</span>
        </div>
      </div>
    </header>

    <!-- 메인 컨텐츠 -->
    <main class="main-content">
      <div class="page-header">
        <h1 class="page-title">알림</h1>
        <p class="page-subtitle">모든 알림을 확인하고 관리하세요</p>
      </div>
      
      <!-- 알림 필터 -->
      <div class="notification-filters">
        <button 
          v-for="filter in filters" 
          :key="filter.key"
          @click="setActiveFilter(filter.key)"
          :class="['filter-button', { active: activeFilter === filter.key }]"
        >
          {{ filter.label }}
          <span v-if="filter.count > 0" class="filter-count">{{ filter.count }}</span>
        </button>
      </div>
      
      <!-- 알림 목록 -->
      <div class="notification-list">
        <div 
          v-for="notification in filteredNotifications" 
          :key="notification.id"
          class="notification-item"
          :class="{ unread: !notification.read }"
          @click="toggleRead(notification.id)"
        >
          <div class="notification-icon">{{ notification.icon }}</div>
          <div class="notification-content">
            <div class="notification-header">
              <h3>{{ notification.title }}</h3>
              <span class="notification-time">{{ notification.time }}</span>
            </div>
            <p class="notification-message">{{ notification.message }}</p>
            <div class="notification-meta">
              <span class="notification-type">{{ notification.type }}</span>
              <span v-if="!notification.read" class="unread-indicator">새 알림</span>
            </div>
          </div>
          <div class="notification-actions">
            <button @click.stop="deleteNotification(notification.id)" class="delete-btn">삭제</button>
          </div>
        </div>
        
        <div v-if="filteredNotifications.length === 0" class="empty-state">
          <div class="empty-icon">🔔</div>
          <h3>알림이 없습니다</h3>
          <p>새로운 알림이 오면 여기에 표시됩니다.</p>
        </div>
      </div>
      
      <!-- 페이지네이션 -->
      <div class="pagination">
        <button 
          @click="previousPage" 
          :disabled="currentPage === 1"
          class="page-button"
        >
          이전
        </button>
        <span class="page-info">{{ currentPage }} / {{ totalPages }}</span>
        <button 
          @click="nextPage" 
          :disabled="currentPage === totalPages"
          class="page-button"
        >
          다음
        </button>
      </div>
    </main>
  </div>
</template>

<script>
export default {
  name: 'NotificationPage',
  data() {
    return {
      activeFilter: 'all',
      currentPage: 1,
      itemsPerPage: 10,
      filters: [
        { key: 'all', label: '전체', count: 0 },
        { key: 'unread', label: '읽지 않음', count: 0 },
        { key: 'project', label: '프로젝트', count: 0 },
        { key: 'meeting', label: '미팅', count: 0 },
        { key: 'system', label: '시스템', count: 0 }
      ],
      notifications: [
        {
          id: 1,
          title: '새로운 프로젝트 할당',
          message: '한화시스템 일정관리 웹서비스 MVP 개발 프로젝트에 할당되었습니다. 프로젝트 시작일은 9월 1일입니다.',
          time: '2시간 전',
          icon: '📋',
          type: '프로젝트',
          read: false,
          category: 'project'
        },
        {
          id: 2,
          title: '미팅 일정 변경',
          message: '내일 오전 10시 팀 미팅이 오후 2시로 변경되었습니다. 회의실은 A동 301호입니다.',
          time: '4시간 전',
          icon: '📅',
          type: '미팅',
          read: false,
          category: 'meeting'
        },
        {
          id: 3,
          title: '문서 업데이트',
          message: '프로젝트 요구사항 문서가 업데이트되었습니다. 새로운 기능 요구사항이 추가되었습니다.',
          time: '1일 전',
          icon: '📄',
          type: '문서',
          read: true,
          category: 'project'
        },
        {
          id: 4,
          title: '시스템 점검 안내',
          message: '시스템 점검으로 인해 9월 25일 오전 2시부터 4시까지 서비스가 일시 중단됩니다.',
          time: '2일 전',
          icon: '⚠️',
          type: '시스템',
          read: true,
          category: 'system'
        },
        {
          id: 5,
          title: '프로젝트 마일스톤 완료',
          message: 'React Native 모바일 앱 개발 프로젝트의 Phase 1이 완료되었습니다.',
          time: '3일 전',
          icon: '🎉',
          type: '프로젝트',
          read: true,
          category: 'project'
        },
        {
          id: 6,
          title: '팀 미팅 일정',
          message: '내일 오전 10시에 주간 팀 미팅이 예정되어 있습니다.',
          time: '4일 전',
          icon: '👥',
          type: '미팅',
          read: true,
          category: 'meeting'
        },
        {
          id: 7,
          title: '새로운 할일 추가',
          message: 'AI 챗봇 서비스 구축 프로젝트에 새로운 할일이 추가되었습니다.',
          time: '5일 전',
          icon: '✅',
          type: '프로젝트',
          read: true,
          category: 'project'
        },
        {
          id: 8,
          title: '시스템 업데이트',
          message: '시스템이 최신 버전으로 업데이트되었습니다. 새로운 기능을 확인해보세요.',
          time: '1주일 전',
          icon: '🔄',
          type: '시스템',
          read: true,
          category: 'system'
        }
      ]
    }
  },
  computed: {
    filteredNotifications() {
      let filtered = this.notifications
      
      if (this.activeFilter === 'unread') {
        filtered = filtered.filter(n => !n.read)
      } else if (this.activeFilter !== 'all') {
        filtered = filtered.filter(n => n.category === this.activeFilter)
      }
      
      const start = (this.currentPage - 1) * this.itemsPerPage
      const end = start + this.itemsPerPage
      return filtered.slice(start, end)
    },
    totalPages() {
      let filtered = this.notifications
      
      if (this.activeFilter === 'unread') {
        filtered = filtered.filter(n => !n.read)
      } else if (this.activeFilter !== 'all') {
        filtered = filtered.filter(n => n.category === this.activeFilter)
      }
      
      return Math.ceil(filtered.length / this.itemsPerPage)
    },
    unreadCount() {
      return this.notifications.filter(n => !n.read).length
    }
  },
  methods: {
    setActiveFilter(filter) {
      this.activeFilter = filter
      this.currentPage = 1
      this.updateFilterCounts()
    },
    updateFilterCounts() {
      this.filters.forEach(filter => {
        if (filter.key === 'all') {
          filter.count = this.notifications.length
        } else if (filter.key === 'unread') {
          filter.count = this.notifications.filter(n => !n.read).length
        } else {
          filter.count = this.notifications.filter(n => n.category === filter.key).length
        }
      })
    },
    toggleRead(id) {
      const notification = this.notifications.find(n => n.id === id)
      if (notification) {
        notification.read = !notification.read
        this.updateFilterCounts()
      }
    },
    deleteNotification(id) {
      const index = this.notifications.findIndex(n => n.id === id)
      if (index > -1) {
        this.notifications.splice(index, 1)
        this.updateFilterCounts()
      }
    },
    previousPage() {
      if (this.currentPage > 1) {
        this.currentPage--
      }
    },
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++
      }
    }
  },
  mounted() {
    this.updateFilterCounts()
  }
}
</script>

<style scoped>
.notification-page {
  display: flex;
  min-height: 100vh;
  background: #F5F5F5;
}

/* 사이드바 (HomePage와 동일) */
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

/* 헤더 (HomePage와 동일) */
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

/* 알림 필터 */
.notification-filters {
  display: flex;
  gap: 12px;
  margin-bottom: 30px;
  flex-wrap: wrap;
}

.filter-button {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: #FFFFFF;
  border: 1px solid #DDDDDD;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  color: #666666;
  cursor: pointer;
  transition: all 0.3s ease;
}

.filter-button:hover {
  background: #F8F9FA;
  border-color: #007BFF;
}

.filter-button.active {
  background: #007BFF;
  border-color: #007BFF;
  color: white;
}

.filter-count {
  background: #FF4444;
  color: white;
  border-radius: 12px;
  padding: 2px 8px;
  font-size: 12px;
  font-weight: bold;
}

/* 알림 목록 */
.notification-list {
  background: #FFFFFF;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.notification-item {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 20px;
  border-bottom: 1px solid #F0F0F0;
  cursor: pointer;
  transition: all 0.3s ease;
}

.notification-item:hover {
  background: #F8F9FA;
}

.notification-item.unread {
  background: #F0F8FF;
  border-left: 4px solid #007BFF;
}

.notification-item:last-child {
  border-bottom: none;
}

.notification-icon {
  font-size: 24px;
  margin-top: 4px;
}

.notification-content {
  flex: 1;
}

.notification-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 8px;
}

.notification-content h3 {
  font-size: 16px;
  font-weight: 600;
  color: #1C0F0F;
  margin: 0;
}

.notification-time {
  font-size: 12px;
  color: #999999;
  white-space: nowrap;
}

.notification-message {
  font-size: 14px;
  color: #666666;
  line-height: 1.5;
  margin-bottom: 12px;
}

.notification-meta {
  display: flex;
  align-items: center;
  gap: 12px;
}

.notification-type {
  background: #E9ECEF;
  color: #666666;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}

.unread-indicator {
  background: #007BFF;
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}

.notification-actions {
  display: flex;
  align-items: center;
}

.delete-btn {
  background: none;
  border: none;
  color: #FF4444;
  font-size: 12px;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 4px;
  transition: all 0.3s ease;
}

.delete-btn:hover {
  background: #FFE0E0;
}

/* 빈 상태 */
.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #666666;
}

.empty-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.empty-state h3 {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 8px;
  color: #1C0F0F;
}

.empty-state p {
  font-size: 14px;
  color: #666666;
}

/* 페이지네이션 */
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
  margin-top: 30px;
}

.page-button {
  padding: 8px 16px;
  background: #FFFFFF;
  border: 1px solid #DDDDDD;
  border-radius: 8px;
  font-size: 14px;
  color: #666666;
  cursor: pointer;
  transition: all 0.3s ease;
}

.page-button:hover:not(:disabled) {
  background: #F8F9FA;
  border-color: #007BFF;
  color: #007BFF;
}

.page-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.page-info {
  font-size: 14px;
  color: #666666;
  font-weight: 500;
}
</style>
