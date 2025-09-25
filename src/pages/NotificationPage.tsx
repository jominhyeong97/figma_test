import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

interface Notification {
  id: number
  title: string
  message: string
  time: string
  isRead: boolean
  type: 'info' | 'warning' | 'success' | 'error'
}

const NotificationPage: React.FC = () => {
  const navigate = useNavigate()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedNotification, setSelectedNotification] = useState<Notification | null>(null)

  // 샘플 알림 데이터
  const notifications: Notification[] = [
    {
      id: 1,
      title: '새로운 프로젝트 초대',
      message: '김철수님이 "웹사이트 리뉴얼" 프로젝트에 초대했습니다.',
      time: '5분 전',
      isRead: false,
      type: 'info'
    },
    {
      id: 2,
      title: '일정 알림',
      message: '오늘 오후 2시에 팀 미팅이 예정되어 있습니다.',
      time: '1시간 전',
      isRead: false,
      type: 'warning'
    },
    {
      id: 3,
      title: '작업 완료',
      message: '디자인 시안 검토가 완료되었습니다.',
      time: '3시간 전',
      isRead: true,
      type: 'success'
    },
    {
      id: 4,
      title: '시스템 오류',
      message: '파일 업로드 중 오류가 발생했습니다. 다시 시도해주세요.',
      time: '1일 전',
      isRead: true,
      type: 'error'
    }
  ]

  const handleNotificationClick = (notification: Notification) => {
    setSelectedNotification(notification)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setSelectedNotification(null)
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'info':
        return 'ℹ️'
      case 'warning':
        return '⚠️'
      case 'success':
        return '✅'
      case 'error':
        return '❌'
      default:
        return '📢'
    }
  }

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'info':
        return 'bg-blue-50 border-blue-200'
      case 'warning':
        return 'bg-yellow-50 border-yellow-200'
      case 'success':
        return 'bg-green-50 border-green-200'
      case 'error':
        return 'bg-red-50 border-red-200'
      default:
        return 'bg-gray-50 border-gray-200'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* 사이드바 */}
      <div className="w-70 bg-gray-800 text-white">
        <div className="p-5">
          {/* 로고 */}
          <div className="flex items-center mb-8">
            <div className="w-5 h-5 bg-yellow-400 rounded mr-3"></div>
            <h1 className="text-xl font-bold">Orbit 워크스페이스</h1>
            <span className="ml-2 text-sm">▼</span>
          </div>

          {/* 네비게이션 */}
          <nav className="space-y-2">
            <div className="bg-yellow-400 bg-opacity-20 rounded-lg p-3">
              <div className="flex items-center">
                <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
                </svg>
                <span className="font-bold">홈</span>
              </div>
            </div>

            <div className="hover:bg-white hover:bg-opacity-10 rounded-lg p-3 cursor-pointer">
              <div className="flex items-center">
                <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
                </svg>
                <span className="font-bold">내 일정</span>
              </div>
            </div>

            <div className="hover:bg-white hover:bg-opacity-10 rounded-lg p-3 cursor-pointer">
              <div className="flex items-center">
                <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
                </svg>
                <span className="font-bold">채팅</span>
              </div>
            </div>

            <div className="hover:bg-white hover:bg-opacity-10 rounded-lg p-3 cursor-pointer">
              <div className="flex items-center">
                <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M10 4H4c-1.11 0-2 .89-2 2v12c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2h-8l-2-2z"/>
                </svg>
                <span className="font-bold">문서함</span>
              </div>
            </div>

            <div className="hover:bg-white hover:bg-opacity-10 rounded-lg p-3 cursor-pointer">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M10 4H4c-1.11 0-2 .89-2 2v12c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2h-8l-2-2z"/>
                  </svg>
                  <span className="font-bold">프로젝트</span>
                </div>
                <span className="text-sm">▼</span>
              </div>
            </div>
          </nav>

          {/* 스토리지 사용량 */}
          <div className="mt-8">
            <div className="flex items-center mb-2">
              <div className="w-3 h-3 bg-yellow-400 rounded mr-2"></div>
              <span className="text-sm font-bold">스토리지 사용량</span>
            </div>
            <div className="bg-white bg-opacity-20 rounded-full h-1.5 mb-2">
              <div className="bg-yellow-400 h-1.5 rounded-full" style={{width: '48%'}}></div>
            </div>
            <p className="text-xs text-gray-400">4.8GB/10GB</p>
          </div>

          {/* 저작권 */}
          <div className="mt-8 text-xs text-gray-400">
            copyright © 2025 all rights
          </div>
        </div>
      </div>

      {/* 메인 컨텐츠 영역 */}
      <div className="flex-1">
        {/* 헤더 */}
        <div className="bg-gray-50 border-b border-gray-200 h-20">
          <div className="flex items-center justify-between h-full px-8">
            {/* 검색바 */}
            <div className="flex-1 max-w-2xl">
              <div className="relative">
                <input
                  type="text"
                  placeholder="검색"
                  className="w-full h-10 pl-4 pr-10 bg-white border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                  🔍
                </div>
              </div>
            </div>

            {/* 알림 벨 */}
            <div className="relative ml-8">
              <button className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors">
                <svg className="w-6 h-6 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/>
                </svg>
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-xs text-white font-medium">14</span>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* 메인 컨텐츠 */}
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">오늘의 일정</h1>
            <p className="text-gray-600">적을 거 있으면 적으십쇼</p>
          </div>

          {/* 알림 목록 */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">알림</h2>
              <div className="space-y-4">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    onClick={() => handleNotificationClick(notification)}
                    className={`p-4 rounded-lg border cursor-pointer transition-all hover:shadow-md ${getNotificationColor(notification.type)} ${
                      !notification.isRead ? 'ring-2 ring-blue-200' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3">
                        <span className="text-2xl">{getNotificationIcon(notification.type)}</span>
                        <div className="flex-1">
                          <h3 className="font-medium text-gray-900">{notification.title}</h3>
                          <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                          <p className="text-xs text-gray-500 mt-2">{notification.time}</p>
                        </div>
                      </div>
                      {!notification.isRead && (
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 알림 모달 */}
      {isModalOpen && selectedNotification && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <span className="text-3xl">{getNotificationIcon(selectedNotification.type)}</span>
                  <h3 className="text-lg font-semibold text-gray-900">{selectedNotification.title}</h3>
                </div>
                <button
                  onClick={closeModal}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              <div className="mb-6">
                <p className="text-gray-700 mb-4">{selectedNotification.message}</p>
                <div className="text-sm text-gray-500">
                  <span className="font-medium">시간:</span> {selectedNotification.time}
                </div>
                <div className="text-sm text-gray-500">
                  <span className="font-medium">상태:</span> {selectedNotification.isRead ? '읽음' : '읽지 않음'}
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={closeModal}
                  className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  닫기
                </button>
                <button
                  onClick={() => {
                    // 알림 읽음 처리 로직
                    closeModal()
                  }}
                  className="flex-1 bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors"
                >
                  확인
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 뒤로가기 버튼 */}
      <div className="fixed bottom-6 left-6 z-40">
        <button
          onClick={() => navigate('/')}
          className="bg-white shadow-lg text-gray-700 px-6 py-3 rounded-full border border-gray-200 hover:bg-gray-50 transition-all duration-300 flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          홈으로 돌아가기
        </button>
      </div>
    </div>
  )
}

export default NotificationPage
