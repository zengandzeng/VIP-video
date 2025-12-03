
export interface User {
  id: string;
  username: string;
  email?: string;
  phone?: string;
  role: 'user' | 'admin';
  isVip: boolean;
  avatar?: string;
  history: HistoryItem[];
  joinDate: number;
}

export interface HistoryItem {
  id: string;
  title: string;
  url: string;
  timestamp: number;
}

export interface ParsingLine {
  id: string;
  name: string;
  url: string;
  isVipOnly?: boolean;
  speed?: 'Fast' | 'Normal' | 'Slow';
}

export interface SiteInfo {
  name: string;
  url: string;
  iconColor: string;
}
