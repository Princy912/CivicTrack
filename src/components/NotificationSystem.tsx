import React, { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { ScrollArea } from './ui/scroll-area';
import { 
  Bell, 
  CheckCircle, 
  Trophy, 
  Users, 
  Clock,
  AlertTriangle,
  MessageSquare,
  X,
  MapPin
} from 'lucide-react';

interface Notification {
  id: string;
  type: 'status_update' | 'achievement' | 'community' | 'reminder' | 'new_report' | 'high_priority' | 'escalation' | 'citizen_interaction';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  icon: React.ReactNode;
  color: string;
}

interface NotificationSystemProps {
  userType: 'citizen' | 'admin';
}

export function NotificationSystem({ userType }: NotificationSystemProps) {
  
  // Sample notifications based on user type
  const citizenNotifications: Notification[] = [
    {
      id: '1',
      type: 'status_update',
      title: 'Report Status Update',
      message: "Your report on Pothole at MG Road is Resolved.",
      timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
      read: false,
      icon: <CheckCircle className="size-5 text-white" />,
      color: 'bg-blue-500'
    },
    {
      id: '2',
      type: 'achievement',
      title: 'Achievements & Rewards',
      message: "You unlocked Eagle Eye: 50 points.",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      read: false,
      icon: <Trophy className="size-5 text-white" />,
      color: 'bg-yellow-500'
    },
    {
      id: '3',
      type: 'community',
      title: 'Community Updates',
      message: '5 citizens upvoted your report.',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5), // 5 hours ago
      read: false,
      icon: <Users className="size-5 text-white" />,
      color: 'bg-green-500'
    },
    {
      id: '4',
      type: 'reminder',
      title: 'Reminder',
      message: "Confirm resolution for your last report.",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
      read: false,
      icon: <Bell className="size-5 text-white" />,
      color: 'bg-yellow-500'
    }
  ];

  const adminNotifications: Notification[] = [
    {
      id: '1',
      type: 'new_report',
      title: 'New Reports',
      message: 'New issue: Streetlight not working in Whitefield.',
      timestamp: new Date(Date.now() - 1000 * 60 * 15), // 15 minutes ago
      read: false,
      icon: <MapPin className="size-5 text-white" />,
      color: 'bg-blue-500'
    },
    {
      id: '2',
      type: 'high_priority',
      title: 'High Priority Alerts',
      message: 'Critical issue: Open manhole on MG Road.',
      timestamp: new Date(Date.now() - 1000 * 60 * 45), // 45 minutes ago
      read: false,
      icon: <AlertTriangle className="size-5 text-white" />,
      color: 'bg-red-500'
    },
    {
      id: '3',
      type: 'escalation',
      title: 'SLA Escalations',
      message: 'Report pending for 7+ days in Indiranagar.',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      read: false,
      icon: <Clock className="size-5 text-white" />,
      color: 'bg-orange-500'
    },
    {
      id: '4',
      type: 'citizen_interaction',
      title: 'Citizen Interactions',
      message: 'Citizen added a photo to their garbage report.',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4), // 4 hours ago
      read: false,
      icon: <MessageSquare className="size-5 text-white" />,
      color: 'bg-green-500'
    }
  ];

  const notifications = userType === 'citizen' ? citizenNotifications : adminNotifications;
  const [notificationList, setNotificationList] = useState(notifications);
  const unreadCount = notificationList.filter(n => !n.read).length;

  const markAsRead = (id: string) => {
    setNotificationList(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  const markAllAsRead = () => {
    setNotificationList(prev => 
      prev.map(n => ({ ...n, read: true }))
    );
  };

  const removeNotification = (id: string) => {
    setNotificationList(prev => prev.filter(n => n.id !== id));
  };

  const formatTimestamp = (timestamp: Date) => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 60) {
      return `${minutes}m ago`;
    } else if (hours < 24) {
      return `${hours}h ago`;
    } else {
      return `${days}d ago`;
    }
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="sm" className="relative">
          <Bell className="size-4" />
          {unreadCount > 0 && (
            <Badge 
              variant="destructive" 
              className="absolute -top-1 -right-1 size-5 flex items-center justify-center p-0 text-xs"
            >
              {unreadCount}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-96 p-0 shadow-lg" align="end">
        <div className="p-4 border-b bg-white rounded-t-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-medium">Notifications</h3>
              {unreadCount > 0 && (
                <Badge variant="default" className="bg-blue-500 text-white rounded-full px-2 py-1 text-xs">
                  {unreadCount}
                </Badge>
              )}
            </div>
            {unreadCount > 0 && (
              <Button variant="ghost" size="sm" onClick={markAllAsRead} className="text-blue-600 hover:text-blue-800">
                Mark all as read
              </Button>
            )}
          </div>
        </div>
        <ScrollArea className="max-h-96 bg-white rounded-b-lg">
          <div className="p-0">
            {notificationList.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Bell className="size-8 mx-auto mb-2 text-gray-400" />
                <p className="text-sm">No notifications</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {notificationList.map((notification) => (
                  <div
                    key={notification.id}
                    className={`p-4 cursor-pointer transition-colors relative ${
                      !notification.read 
                        ? 'bg-blue-50 hover:bg-blue-100' 
                        : 'hover:bg-gray-50'
                    }`}
                    onClick={() => markAsRead(notification.id)}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`size-10 rounded-full flex items-center justify-center flex-shrink-0 ${notification.color}`}>
                        {notification.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900 mb-1">
                              {notification.title}
                            </h4>
                            <p className="text-sm text-gray-700 leading-relaxed">
                              {notification.message}
                            </p>
                            <p className="text-xs text-gray-500 mt-2">
                              {formatTimestamp(notification.timestamp)}
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="size-6 p-0 hover:bg-gray-200 ml-2"
                            onClick={(e) => {
                              e.stopPropagation();
                              removeNotification(notification.id);
                            }}
                          >
                            <X className="size-3" />
                          </Button>
                        </div>
                        {!notification.read && (
                          <div className="absolute top-4 right-4 size-2 bg-blue-500 rounded-full" />
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </ScrollArea>
      </PopoverContent>
    </Popover>
  );
}