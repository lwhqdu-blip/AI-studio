
export enum Tab {
  HOME = 'HOME',
  DISCOVERY = 'DISCOVERY',
  ME = 'ME',
  // Sub-pages
  TEST = 'TEST',
  REPORT = 'REPORT',
  APPOINTMENT = 'APPOINTMENT',
  MALL = 'MALL' // Kept for legacy compatibility if needed, though likely unused
}

export interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  avatar: string;
  isMain?: boolean;
  age: number;
  healthScore: number;
}

export interface FeedItem {
  id: string;
  type: 'status' | 'weather' | 'news' | 'activity';
  title: string;
  content: string;
  action?: string;
  time: string;
  highlight?: boolean;
}

export interface Product {
  id: string;
  name: string;
  desc?: string;
  image: string;
  tag?: string;
  link?: string;
  price?: number;
  pointsPrice?: number;
  originalPrice?: number;
  type?: 'service' | 'goods' | string;
}

export interface Article {
  id: string;
  title: string;
  snippet: string;
  image: string;
  date: string;
  readCount: number;
}

export interface CommunityActivity {
  id: string;
  title: string;
  time: string;
  location: string;
  pointsReward: number;
  joined: boolean;
  image: string;
  tags: string[];
}

export interface ActionPlanItem {
  type: 'diet' | 'supplement' | 'activity';
  icon: string;
  title: string;
  desc: string;
  actionText?: string;
  price?: number;
  isGoods?: boolean;
}

export interface BodyPartStatus {
  id: string;
  name: string;
  status: 'good' | 'warning' | 'danger';
  score: number;
  desc: string;
  x: number;
  y: number;
}

export interface HealthTrend {
  date: string;
  value: number;
}
