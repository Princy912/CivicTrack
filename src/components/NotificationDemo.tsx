import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { 
  Bell, 
  CheckCircle, 
  Trophy, 
  Users, 
  AlertTriangle,
  MessageSquare,
  ArrowUp
} from 'lucide-react';
import notificationImage from 'figma:asset/254eb23063844081922665d4f1ba1e567743e3d8.png';

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  icon: React.ReactNode;
  iconBg: string;
}

export function NotificationDemo() {
  const citizenNotifications: NotificationItem[] = [
    {
      id: '1',
      title: 'Report Status Update',
      message: "Your report on 'Streetlight working' is now Resolved.",
      icon: <CheckCircle className="size-5 text-white" />,
      iconBg: 'bg-blue-500'
    },
    {
      id: '2',
      title: 'Achievements & Rewards',
      message: "Congrats! You unlocked 'Eagle Eye - 50 pts'",
      icon: <Trophy className="size-5 text-white" />,
      iconBg: 'bg-yellow-500'
    },
    {
      id: '3',
      title: 'Community Updates', 
      message: '10 other citizens upvoted your report',
      icon: <Users className="size-5 text-white" />,
      iconBg: 'bg-green-500'
    },
    {
      id: '4',
      title: 'Reminder',
      message: "Don't forget to confirm resolution for your last report",
      icon: <Bell className="size-5 text-white" />,
      iconBg: 'bg-yellow-500'
    }
  ];

  const adminNotifications: NotificationItem[] = [
    {
      id: '1',
      title: 'New Report Submitted',
      message: 'New issue reported in Indiranagar: Overflowing Garbage Bin',
      icon: <span className="text-white font-bold text-lg">!</span>,
      iconBg: 'bg-red-500'
    },
    {
      id: '2',
      title: 'High Priority Alert',
      message: 'Critical issue reported: Open manhole on MG Road',
      icon: <AlertTriangle className="size-5 text-white" />,
      iconBg: 'bg-orange-500'
    },
    {
      id: '3',
      title: 'Escalations',
      message: '3 reports are pending beyond SLA of 7 days',
      icon: <ArrowUp className="size-5 text-white" />,
      iconBg: 'bg-red-500'
    },
    {
      id: '4',
      title: 'Citizen Interaction',
      message: 'Citizen added a comment/photo to their report',
      icon: <MessageSquare className="size-5 text-white" />,
      iconBg: 'bg-gray-500'
    }
  ];

  const NotificationPanel = ({ title, notifications, userType }: { 
    title: string; 
    notifications: NotificationItem[];
    userType: 'Citizen' | 'Admin';
  }) => (
    <Card className="w-full max-w-md">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between">
          <span className="text-lg">Notifications</span>
          <Bell className="size-5 text-gray-400" />
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {notifications.map((notification) => (
          <div key={notification.id} className="flex items-start gap-3 p-0">
            <div className={`size-10 rounded-full flex items-center justify-center flex-shrink-0 ${notification.iconBg}`}>
              {notification.icon}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-medium text-gray-900 mb-1">
                {notification.title}
              </h4>
              <p className="text-sm text-gray-700 leading-relaxed">
                {notification.message}
              </p>
            </div>
          </div>
        ))}
      </CardContent>
      <div className="px-6 pb-4">
        <div className="text-center">
          <span className="text-lg font-semibold text-gray-800">{userType}</span>
        </div>
      </div>
    </Card>
  );

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Notification System Design</h1>
          <p className="text-gray-600 mb-6">Interactive notification panels for both Citizens and Admins</p>
          
          {/* Reference Image */}
          <div className="mb-8">
            <img 
              src={notificationImage} 
              alt="Notification Design Reference" 
              className="mx-auto rounded-lg shadow-lg border"
            />
            <p className="text-sm text-gray-500 mt-2">Reference Design</p>
          </div>
        </div>

        {/* Implementation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <NotificationPanel 
            title="Citizen Notifications"
            notifications={citizenNotifications}
            userType="Citizen"
          />
          <NotificationPanel 
            title="Admin Notifications" 
            notifications={adminNotifications}
            userType="Admin"
          />
        </div>

        {/* Feature Explanation */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-green-600">🏆 Citizen Notifications</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <h4 className="font-medium">Report Status Updates</h4>
                <p className="text-sm text-gray-600">Keep citizens informed about their report progress</p>
              </div>
              <div>
                <h4 className="font-medium">Achievements & Rewards</h4>
                <p className="text-sm text-gray-600">Motivate through gamification and recognition</p>
              </div>
              <div>
                <h4 className="font-medium">Community Updates</h4>
                <p className="text-sm text-gray-600">Foster engagement through social features</p>
              </div>
              <div>
                <h4 className="font-medium">Reminders</h4>
                <p className="text-sm text-gray-600">Encourage follow-up actions</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-red-600">🚨 Admin Notifications</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <h4 className="font-medium">New Reports</h4>
                <p className="text-sm text-gray-600">Immediate alerts for incoming issues</p>
              </div>
              <div>
                <h4 className="font-medium">High Priority Alerts</h4>
                <p className="text-sm text-gray-600">Critical issues requiring urgent attention</p>
              </div>
              <div>
                <h4 className="font-medium">Escalations</h4>
                <p className="text-sm text-gray-600">SLA breaches and overdue reports</p>
              </div>
              <div>
                <h4 className="font-medium">Citizen Interactions</h4>
                <p className="text-sm text-gray-600">Track citizen engagement and responses</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}