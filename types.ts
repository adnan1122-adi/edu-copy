
export type EmergencyLevel = 'none' | 'lockdown' | 'evacuation' | 'shelter' | 'medical';

export interface EmergencyState {
  active: boolean;
  level: EmergencyLevel;
  message: string;
  timestamp: number;
}

export interface WeatherData {
  temp: number;
  condition: string;
  aqi: number; // Air Quality Index
  alert?: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  type: 'general' | 'event' | 'alert' | 'birthday' | 'achievement';
  author: string;
  expiresAt: number;
  imageUrl?: string;
  targetScreenIds?: string[]; // If empty/undefined, applies to all screens
}

export interface ThemeConfig {
  id: string;
  name: string;
  schoolName?: string;  // Custom School Name
  colors: {
    primary: string;    // Header background, active items
    secondary: string;  // Accents, sub-headers
    background: string; // Main page background
    surface: string;    // Cards/Widgets background
    text: string;       // Primary text
    headerText: string; // Text on top of primary color
  };
  font: 'sans' | 'serif' | 'mono';
  backgroundImage?: string;
  cssGradient?: string; // Optional CSS gradient override for background
  
  // New visual options
  logoUrl?: string;     // URL or Google Drive ID for school logo
  showWeather: boolean; // Toggle weather widget
  showTeacher: boolean; // Toggle teacher name in schedule
  scheduleLayout: 'list' | 'cards' | 'timeline'; // Style of schedule list
}

export interface ScreenConfig {
  id: string;
  name: string;
  location: string;
  type: 'classroom' | 'hallway' | 'reception' | 'office';
  themeId: string; // Links to ThemeConfig
  status: 'online' | 'offline' | 'disabled';
  lastPing: number;
  scheduleId?: string; // Linked to a BellSchedule (Timings)
  classScheduleId?: string; // Linked to a ClassSchedule (Subjects/Teachers)
}

export interface BellSchedule {
  id: string;
  name: string;
  events: { 
    time: string; 
    label: string; 
    type: 'period' | 'break' | 'assembly' | 'dismissal';
    soundId?: string; // Google Drive ID for sound file
  }[];
}

export interface ClassPeriod {
  periodNumber: number; // 1 to 7
  timeRange: string;    // e.g. "07:15-08:00"
  subject: string;
  teacher: string;
}

export interface DailyClassSchedule {
  day: string; // Sunday, Monday, etc.
  periods: ClassPeriod[];
}

export interface ClassSchedule {
  id: string;
  className: string; // Extracted from A1
  week: DailyClassSchedule[];
}

export interface AttendanceStats {
  present: number;
  absent: number;
  late: number;
  total: number;
}

// Global System State (Simulates the Google Sheet/Drive Data Store)
export interface SystemState {
  emergency: EmergencyState;
  screens: ScreenConfig[];
  announcements: Announcement[];
  weather: WeatherData;
  attendance: AttendanceStats;
  bells: BellSchedule[];
  classSchedules: ClassSchedule[];
  themes: ThemeConfig[];
}
