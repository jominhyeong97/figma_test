export interface Member {
  id: string
  name: string
  email: string
  role: 'admin' | 'user'
  userGroup: string
  joinDate: string
  avatar?: string
  status: 'active' | 'inactive'
}

export interface UserGroup {
  id: string
  name: string
  description: string
  memberCount: number
}
