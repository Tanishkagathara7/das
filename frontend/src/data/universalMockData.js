// Universal mock data that can adapt to any project type
export const universalData = {
  // Generic user profile
  user: {
    name: "Jordan Smith",
    email: "jordan@example.com",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
    role: "Administrator",
    status: "online",
    joinDate: "2023-01-15"
  },

  // Adaptable metrics
  metrics: [
    {
      id: 1,
      label: "Total Items",
      value: "2,847",
      change: "+12.5%",
      trend: "up",
      icon: "BarChart3",
      color: "purple"
    },
    {
      id: 2,
      label: "Active Users",
      value: "1,429",
      change: "+8.2%",
      trend: "up",
      icon: "Users",
      color: "blue"
    },
    {
      id: 3,
      label: "Completion Rate",
      value: "94.6%",
      change: "+2.1%",
      trend: "up",
      icon: "TrendingUp",
      color: "emerald"
    },
    {
      id: 4,
      label: "Revenue",
      value: "$48,290",
      change: "-3.2%",
      trend: "down",
      icon: "DollarSign",
      color: "rose"
    }
  ],

  // Generic activity feed
  activities: [
    {
      id: 1,
      user: "Sarah Chen",
      action: "completed",
      target: "Project Alpha",
      timestamp: "2 hours ago",
      type: "success",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b278?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    },
    {
      id: 2,
      user: "Mike Johnson",
      action: "created",
      target: "New document",
      timestamp: "4 hours ago",
      type: "info",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    },
    {
      id: 3,
      user: "Emma Davis",
      action: "updated",
      target: "System settings",
      timestamp: "6 hours ago",
      type: "warning",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    },
    {
      id: 4,
      user: "Alex Kumar",
      action: "joined",
      target: "Team workspace",
      timestamp: "1 day ago",
      type: "success",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    }
  ],

  // Generic projects/items
  projects: [
    {
      id: 1,
      name: "Website Redesign",
      description: "Complete overhaul of the company website with modern design and improved UX",
      status: "In Progress",
      progress: 75,
      priority: "High",
      team: ["Sarah", "Mike", "Emma"],
      deadline: "2025-02-15",
      category: "Design"
    },
    {
      id: 2,
      name: "Mobile App Development",
      description: "Native mobile application for iOS and Android platforms",
      status: "Planning",
      progress: 25,
      priority: "Medium",
      team: ["Alex", "Jordan", "Chris"],
      deadline: "2025-03-30",
      category: "Development"
    },
    {
      id: 3,
      name: "Data Analytics Dashboard",
      description: "Real-time analytics dashboard for business intelligence",
      status: "Review",
      progress: 90,
      priority: "High",
      team: ["Emma", "Sarah"],
      deadline: "2025-01-20",
      category: "Analytics"
    },
    {
      id: 4,
      name: "Marketing Campaign",
      description: "Q1 digital marketing campaign across multiple channels",
      status: "Completed",
      progress: 100,
      priority: "Low",
      team: ["Mike", "Jordan"],
      deadline: "2025-01-10",
      category: "Marketing"
    }
  ],

  // Chart data
  chartData: {
    daily: [
      { name: 'Mon', value: 120 },
      { name: 'Tue', value: 190 },
      { name: 'Wed', value: 300 },
      { name: 'Thu', value: 250 },
      { name: 'Fri', value: 420 },
      { name: 'Sat', value: 380 },
      { name: 'Sun', value: 290 }
    ],
    monthly: [
      { name: 'Jan', users: 400, revenue: 2400 },
      { name: 'Feb', users: 300, revenue: 1398 },
      { name: 'Mar', users: 200, revenue: 9800 },
      { name: 'Apr', users: 278, revenue: 3908 },
      { name: 'May', users: 189, revenue: 4800 },
      { name: 'Jun', users: 239, revenue: 3800 }
    ]
  },

  // Team members
  team: [
    {
      id: 1,
      name: "Sarah Chen",
      role: "Design Lead",
      email: "sarah@example.com",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b278?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
      department: "Design",
      status: "online",
      expertise: ["UI/UX Design", "Prototyping", "User Research"]
    },
    {
      id: 2,
      name: "Mike Johnson",
      role: "Senior Developer",
      email: "mike@example.com",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
      department: "Engineering",
      status: "busy",
      expertise: ["React", "Node.js", "Cloud Architecture"]
    },
    {
      id: 3,
      name: "Emma Davis",
      role: "Product Manager",
      email: "emma@example.com",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
      department: "Product",
      status: "away",
      expertise: ["Strategy", "Analytics", "User Research"]
    },
    {
      id: 4,
      name: "Alex Kumar",
      role: "Data Scientist",
      email: "alex@example.com",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
      department: "Data",
      status: "online",
      expertise: ["Machine Learning", "Python", "Data Visualization"]
    }
  ],

  // FAQ data
  faqs: [
    {
      id: 1,
      question: "How do I get started with the platform?",
      answer: "Getting started is simple! Create your account, complete the onboarding process, and you'll have access to all features. Our guided tour will help you navigate the interface and set up your first project."
    },
    {
      id: 2,
      question: "Can I collaborate with my team members?",
      answer: "Absolutely! Our platform is built for collaboration. You can invite team members, assign roles and permissions, share projects, and work together in real-time. Use comments, mentions, and notifications to stay connected."
    },
    {
      id: 3,
      question: "What integrations are available?",
      answer: "We offer integrations with popular tools like Slack, Google Workspace, Microsoft Teams, Zoom, GitHub, and many more. You can also use our API to build custom integrations for your specific workflow needs."
    },
    {
      id: 4,
      question: "Is my data secure and backed up?",
      answer: "Security is our top priority. We use enterprise-grade encryption, regular security audits, and automated backups. Your data is stored in secure data centers with 99.9% uptime guarantee and comprehensive disaster recovery plans."
    },
    {
      id: 5,
      question: "How can I upgrade or change my plan?",
      answer: "You can upgrade, downgrade, or modify your plan anytime from your account settings. Changes take effect immediately, and we'll prorate any billing adjustments. No long-term contracts or hidden fees."
    }
  ],

  // Company information
  company: {
    name: "Stellar",
    tagline: "Building the future of digital experiences",
    mission: "To empower teams and individuals with elegant, powerful tools that amplify human potential and creativity.",
    vision: "A world where technology seamlessly enhances human collaboration and productivity.",
    founded: "2020",
    employees: "150+",
    values: [
      {
        title: "Human-Centered Design",
        description: "Every decision we make starts with understanding and empowering our users.",
        icon: "Heart"
      },
      {
        title: "Excellence in Craft",
        description: "We obsess over details and constantly push the boundaries of what's possible.",
        icon: "Award"
      },
      {
        title: "Collaborative Spirit",
        description: "Great things happen when diverse minds come together with a shared purpose.",
        icon: "Users"
      }
    ]
  }
};