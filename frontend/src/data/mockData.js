// Mock data for personal dashboard
export const mockUserData = {
  user: {
    name: "Alex Chen",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80",
    title: "Product Designer",
    level: "Pro",
    experience: 2840,
    nextLevelExp: 3000
  },
  
  stats: {
    totalProjects: 42,
    completedTasks: 187,
    teamMembers: 8,
    productivity: 94
  },

  recentActivities: [
    { 
      id: 1, 
      action: "Completed design review", 
      project: "Mobile App Redesign", 
      time: "2 hours ago",
      type: "completion"
    },
    { 
      id: 2, 
      action: "Started new sprint", 
      project: "Dashboard Analytics", 
      time: "4 hours ago",
      type: "start"
    },
    { 
      id: 3, 
      action: "Team meeting scheduled", 
      project: "Q1 Planning", 
      time: "6 hours ago",
      type: "meeting"
    },
    { 
      id: 4, 
      action: "Uploaded design assets", 
      project: "Brand Guidelines", 
      time: "1 day ago",
      type: "upload"
    },
    { 
      id: 5, 
      action: "Code review completed", 
      project: "Feature Implementation", 
      time: "2 days ago",
      type: "review"
    }
  ],

  notifications: [
    { 
      id: 1, 
      title: "New team member joined", 
      message: "Sarah Williams joined your design team",
      time: "30 min ago",
      type: "team",
      unread: true
    },
    { 
      id: 2, 
      title: "Project deadline reminder", 
      message: "Mobile App Redesign due in 3 days",
      time: "2 hours ago",
      type: "deadline",
      unread: true
    },
    { 
      id: 3, 
      title: "Achievement unlocked", 
      message: "Completed 50 design reviews this month",
      time: "5 hours ago",
      type: "achievement",
      unread: false
    }
  ],

  projects: [
    {
      id: 1,
      name: "Mobile App Redesign",
      progress: 85,
      status: "In Progress",
      team: ["Alex", "Sarah", "Mike"],
      deadline: "2025-01-15",
      priority: "high"
    },
    {
      id: 2,
      name: "Dashboard Analytics",
      progress: 60,
      status: "In Progress",
      team: ["Alex", "John", "Lisa"],
      deadline: "2025-01-25",
      priority: "medium"
    },
    {
      id: 3,
      name: "Brand Guidelines",
      progress: 100,
      status: "Completed",
      team: ["Alex", "Emma"],
      deadline: "2025-01-05",
      priority: "low"
    }
  ],

  weeklyProgress: [
    { day: "Mon", tasks: 12, focus: 85 },
    { day: "Tue", tasks: 8, focus: 92 },
    { day: "Wed", tasks: 15, focus: 78 },
    { day: "Thu", tasks: 10, focus: 88 },
    { day: "Fri", tasks: 14, focus: 95 },
    { day: "Sat", tasks: 6, focus: 70 },
    { day: "Sun", tasks: 4, focus: 65 }
  ],

  achievements: [
    { 
      id: 1, 
      title: "Design Master", 
      description: "Completed 100+ designs",
      icon: "trophy",
      earned: true,
      rarity: "legendary"
    },
    { 
      id: 2, 
      title: "Team Player", 
      description: "Collaborated on 25+ projects",
      icon: "users",
      earned: true,
      rarity: "epic"
    },
    { 
      id: 3, 
      title: "Speed Demon", 
      description: "Complete 50 tasks in a week",
      icon: "zap",
      earned: false,
      rarity: "rare"
    }
  ]
};

export const mockTeamData = [
  {
    id: 1,
    name: "Sarah Williams",
    role: "UX Designer",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b278?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
    status: "online",
    expertise: "User Research"
  },
  {
    id: 2,
    name: "Mike Johnson",
    role: "Frontend Developer",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
    status: "busy",
    expertise: "React & Animation"
  },
  {
    id: 3,
    name: "Emma Davis",
    role: "Brand Designer",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
    status: "away",
    expertise: "Visual Identity"
  }
];

export const mockFAQData = [
  {
    id: 1,
    question: "How do I customize my dashboard?",
    answer: "You can customize your dashboard by dragging and dropping widgets, changing themes in settings, and personalizing your workspace layout. Click on any widget to access its configuration options."
  },
  {
    id: 2,
    question: "Can I collaborate with team members?",
    answer: "Absolutely! Invite team members to your workspace, share projects, assign tasks, and track progress together. Use the team section to manage member roles and permissions."
  },
  {
    id: 3,
    question: "How does the achievement system work?",
    answer: "Achievements are unlocked based on your activity and milestones. Complete projects, collaborate with teammates, and maintain consistent productivity to earn rewards and level up your profile."
  },
  {
    id: 4,
    question: "Is my data secure and private?",
    answer: "Yes, we use enterprise-grade encryption and security measures. Your data is stored securely with regular backups, and we never share your information with third parties without your consent."
  },
  {
    id: 5,
    question: "Can I export my project data?",
    answer: "You can export your project data in multiple formats including CSV, JSON, and PDF reports. Go to Settings > Data Export to access these options and schedule automated backups."
  }
];