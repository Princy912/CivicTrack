import React, { useState, useEffect, useRef } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Progress } from './ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from './ui/alert-dialog';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { toast } from 'sonner@2.0.3';
import { 
  Camera, 
  MapPin, 
  Mic, 
  Send, 
  Star, 
  Trophy, 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Wifi,
  WifiOff,
  Phone,
  MessageSquare,
  Upload,
  ThumbsUp,
  Edit3,
  Loader2,
  Trash2,
  Video,
  Play,
  Pause,
  MicOff,
  Users,
  Gift,
  Target,
  Flame,
  Crown,
  Award,
  Share2,
  UserPlus,
  BarChart3,
  Heart,
  Medal,
  Bell,
  Zap,
  Shield,
  Image as ImageIcon
} from 'lucide-react';
import { IssueReport, Citizen, IssueCategory } from '../types';
import { mockBackend } from '../services/mockBackend';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { NotificationSystem } from './NotificationSystem';
import { LocationPicker } from './LocationPicker';

interface CitizenAppEnhancedProps {
  onSwitchToAdmin: () => void;
}

interface CommunityPost {
  id: string;
  userName: string;
  userAvatar: string;
  content: string;
  image?: string;
  timestamp: Date;
  likes: number;
  category: string;
  liked: boolean;
  replies: {
    id: string;
    userName: string;
    userAvatar: string;
    content: string;
    timestamp: Date;
  }[];
}

interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'reporter' | 'accuracy' | 'engagement' | 'special';
  requirement: number;
  progress: number;
  completed: boolean;
  points: number;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export function CitizenAppEnhanced({ onSwitchToAdmin }: CitizenAppEnhancedProps) {
  const [currentUser, setCurrentUser] = useState<Citizen | null>(null);
  const [userReports, setUserReports] = useState<IssueReport[]>([]);
  const [leaderboard, setLeaderboard] = useState<Citizen[]>([]);
  const [activeTab, setActiveTab] = useState('home');
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string>('');
  const [locationPermission, setLocationPermission] = useState<'granted' | 'denied' | 'prompt'>('prompt');
  const [editingReport, setEditingReport] = useState<IssueReport | null>(null);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordingIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoCapturing, setIsVideoCapturing] = useState(false);
  
  // Community interaction states
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  // Report form state
  const [newReport, setNewReport] = useState({
    title: '',
    description: '',
    category: '' as IssueCategory,
    images: [] as string[],
    videos: [] as string[],
    location: { lat: 12.9716, lng: 77.5946, address: 'Current Location' }
  });

  // Community posts for the home page
  const [communityPosts, setCommunityPosts] = useState<CommunityPost[]>([
    {
      id: '1',
      userName: 'Priya Sharma',
      userAvatar: 'https://images.unsplash.com/photo-1598207950171-53387c37007a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwcGVvcGxlJTIwcHJvZmlsZSUyMHBob3Rvc3xlbnwxfHx8fDE3NTg4MDUyMDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      content: "Thanks to everyone who upvoted my pothole report! The city fixed it within 3 days. This app really works! 🙌",
      image: 'https://images.unsplash.com/photo-1694010751761-4acbb915e3e0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwc3RyZWV0JTIwaW1wcm92ZW1lbnR8ZW58MXx8fHwxNzU4ODIzODUxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
      likes: 24,
      liked: false,
      category: 'Success Story',
      replies: [
        {
          id: 'r1',
          userName: 'Rajesh Kumar',
          userAvatar: 'https://images.unsplash.com/photo-1570095354203-130e525ae0e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhwcm9mZXNzaW9uYWwlMjBwZW9wbGUlMjBwb3J0cmFpdHN8ZW58MXx8fHwxNzU4ODIzODQzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          content: 'Great work! This inspires me to report more issues in my area.',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 1)
        }
      ]
    },
    {
      id: '2',
      userName: 'Rajesh Kumar',
      userAvatar: 'https://images.unsplash.com/photo-1570095354203-130e525ae0e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhwcm9mZXNzaW9uYWwlMjBwZW9wbGUlMjBwb3J0cmFpdHN8ZW58MXx8fHwxNzU4ODIzODQzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      content: "Just earned my 'Community Hero' badge! Love how this app motivates us to make our city better. Keep reporting, citizens! 💪",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
      likes: 18,
      liked: true,
      category: 'Achievement',
      replies: []
    },
    {
      id: '3',
      userName: 'Anita Reddy',
      userAvatar: 'https://images.unsplash.com/flagged/photo-1563716297001-0e6cdade0198?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjBwZW9wbGUlMjBncm91cHxlbnwxfHx8fDE3NTg4MDUyMDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      content: "The new streetlights in my area are working perfectly now. Thanks to all who supported my report with upvotes!",
      image: 'https://images.unsplash.com/photo-1611021317203-37e3da396a29?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHx1cmJhbiUyMHB1YmxpYyUyMGltcHJvdmVtZW50fGVufDF8fHx8MTc1ODgyMzg2MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 12),
      likes: 15,
      liked: false,
      category: 'Update',
      replies: [
        {
          id: 'r2',
          userName: 'Meera Patel',
          userAvatar: 'https://images.unsplash.com/photo-1573497701119-52dbe8832c17?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHByb2Zlc3Npb25hbCUyMHdvbWFufGVufDF8fHx8MTc1ODc3MjU0N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          content: 'Amazing! The lighting really makes a difference at night.',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 10)
        }
      ]
    },
    {
      id: '4',
      userName: 'Vikram Singh',
      userAvatar: 'https://images.unsplash.com/photo-1659367555211-b67cbbace03a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NTg4MjM5MDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      content: "Reached 500 points today! The rewards system is amazing - just redeemed a bus pass. Civic engagement pays off! 🚌",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 18),
      likes: 21,
      liked: false,
      category: 'Milestone',
      replies: []
    }
  ]);

  useEffect(() => {
    // Clear localStorage on first load to reset to new structure
    if (!localStorage.getItem('civic_app_migrated')) {
      localStorage.removeItem('civic_reports');
      localStorage.removeItem('civic_citizens');
      localStorage.removeItem('civic_admins');
      localStorage.setItem('civic_app_migrated', 'true');
    }
    
    // Auto-login demo user
    mockBackend.loginCitizen('+91-9876543210').then(setCurrentUser);
    
    // Check location permission
    checkLocationPermission();
    
    // Online/offline detection
    const handleOnline = () => {
      setIsOnline(true);
      syncOfflineReports();
    };
    const handleOffline = () => setIsOnline(false);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    if (currentUser) {
      loadUserReports();
      loadLeaderboard();
    }
  }, [currentUser]);

  const checkLocationPermission = async () => {
    if ('geolocation' in navigator) {
      try {
        const permission = await navigator.permissions.query({ name: 'geolocation' });
        setLocationPermission(permission.state);
        
        permission.onchange = () => {
          setLocationPermission(permission.state);
        };
      } catch (error) {
        console.error('Error checking location permission:', error);
      }
    }
  };

  const requestLocationPermission = () => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocationPermission('granted');
          setNewReport(prev => ({
            ...prev,
            location: {
              lat: position.coords.latitude,
              lng: position.coords.longitude,
              address: 'Current Location'
            }
          }));
          toast.success('Location access granted!');
        },
        (error) => {
          setLocationPermission('denied');
          toast.error('Location access denied. You can still manually select location.');
        }
      );
    }
  };

  const loadUserReports = async () => {
    if (!currentUser) return;
    const reports = await mockBackend.getReports({ citizenId: currentUser.id });
    setUserReports(reports);
  };

  const loadLeaderboard = async () => {
    const leaders = await mockBackend.getLeaderboard();
    setLeaderboard(leaders);
  };

  const syncOfflineReports = async () => {
    const syncedCount = await mockBackend.syncOfflineReports();
    if (syncedCount > 0) {
      toast.success(`Synced ${syncedCount} offline reports`);
      loadUserReports();
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const newImages = Array.from(files).map(file => URL.createObjectURL(file));
      setNewReport(prev => ({ ...prev, images: [...prev.images, ...newImages] }));
    }
  };

  const handleVideoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const newVideos = Array.from(files).map(file => URL.createObjectURL(file));
      setNewReport(prev => ({ ...prev, videos: [...prev.videos, ...newVideos] }));
    }
  };

  const capturePhoto = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      const video = document.createElement('video');
      video.srcObject = stream;
      video.play();

      video.onloadedmetadata = () => {
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(video, 0, 0);
        
        canvas.toBlob((blob) => {
          if (blob) {
            const imageUrl = URL.createObjectURL(blob);
            setNewReport(prev => ({ ...prev, images: [...prev.images, imageUrl] }));
          }
        });
        
        stream.getTracks().forEach(track => track.stop());
      };
    } catch (error) {
      toast.error('Could not access camera');
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      
      const audioChunks: BlobPart[] = [];
      
      mediaRecorder.ondataavailable = (event) => {
        audioChunks.push(event.data);
      };
      
      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunks, { type: 'audio/wav' });
        const url = URL.createObjectURL(audioBlob);
        setAudioUrl(url);
        stream.getTracks().forEach(track => track.stop());
      };
      
      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);
      
      recordingIntervalRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
      
    } catch (error) {
      toast.error('Could not access microphone');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      
      if (recordingIntervalRef.current) {
        clearInterval(recordingIntervalRef.current);
      }
    }
  };

  const handleLocationSelect = (location: { lat: number; lng: number; address: string }) => {
    setNewReport(prev => ({
      ...prev,
      location
    }));
  };

  const handleSubmitReport = async () => {
    if (!currentUser || !newReport.title || !newReport.description || !newReport.category) {
      toast.error('Please fill all required fields');
      return;
    }

    try {
      const reportData = {
        ...newReport,
        citizenId: currentUser.id,
        status: 'submitted' as const,
        priority: 'medium' as const,
        audioUrl: audioUrl || undefined
      };

      if (editingReport) {
        await mockBackend.updateReport(editingReport.id, reportData);
        toast.success('Report updated successfully!');
      } else {
        if (isOnline) {
          await mockBackend.submitReport(reportData);
          toast.success('Report submitted successfully!');
        } else {
          mockBackend.saveOfflineReport(reportData);
          toast.success('Report saved offline. Will sync when online.');
        }
      }

      // Reset form
      setNewReport({
        title: '',
        description: '',
        category: '' as IssueCategory,
        images: [],
        videos: [],
        location: { lat: 12.9716, lng: 77.5946, address: 'Current Location' }
      });
      setAudioUrl('');
      setEditingReport(null);

      // Refresh data
      await loadUserReports();
      const updatedUser = await mockBackend.loginCitizen(currentUser.phone);
      setCurrentUser(updatedUser);
      
      setActiveTab('reports');
    } catch (error) {
      toast.error('Failed to submit report');
    }
  };

  const handleUpvote = async (reportId: string) => {
    if (!currentUser) return;
    try {
      await mockBackend.upvoteReport(reportId, currentUser.id);
      loadUserReports();
      toast.success('Report upvoted!');
    } catch (error) {
      toast.error('Failed to upvote');
    }
  };

  const handleDeleteReport = async (reportId: string) => {
    if (!currentUser) return;
    try {
      await mockBackend.deleteReport(reportId, currentUser.id);
      loadUserReports();
      const updatedUser = await mockBackend.loginCitizen(currentUser.phone);
      setCurrentUser(updatedUser);
      toast.success('Report deleted successfully');
    } catch (error) {
      toast.error('Failed to delete report');
    }
  };

  const handleEditReport = (report: IssueReport) => {
    setEditingReport(report);
    setNewReport({
      title: report.title,
      description: report.description,
      category: report.category,
      images: report.images,
      videos: report.videos,
      location: report.location
    });
    if (report.audioUrl) {
      setAudioUrl(report.audioUrl);
    }
    setActiveTab('report');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'submitted': return 'bg-blue-500';
      case 'acknowledged': return 'bg-yellow-500';
      case 'in_progress': return 'bg-orange-500';
      case 'resolved': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'submitted': return <Clock className="size-4" />;
      case 'acknowledged': return <AlertCircle className="size-4" />;
      case 'in_progress': return <TrendingUp className="size-4" />;
      case 'resolved': return <CheckCircle className="size-4" />;
      default: return <Clock className="size-4" />;
    }
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'text-gray-600 bg-gray-100';
      case 'rare': return 'text-blue-600 bg-blue-100';
      case 'epic': return 'text-purple-600 bg-purple-100';
      case 'legendary': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const formatCategory = (category: IssueCategory): string => {
    return category.split('_').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  const formatTimestamp = (timestamp: Date) => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (hours < 24) {
      return `${hours}h ago`;
    } else {
      return `${days}d ago`;
    }
  };

  const handleLikePost = (postId: string) => {
    setCommunityPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          liked: !post.liked,
          likes: post.liked ? post.likes - 1 : post.likes + 1
        };
      }
      return post;
    }));
  };

  const handleReply = (postId: string) => {
    if (!replyText.trim() || !currentUser) return;
    
    setCommunityPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          replies: [...post.replies, {
            id: `r${Date.now()}`,
            userName: currentUser.name,
            userAvatar: 'https://images.unsplash.com/photo-1598207950171-53387c37007a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwcGVvcGxlJTIwcHJvZmlsZSUyMHBob3Rvc3xlbnwxfHx8fDE3NTg4MDUyMDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
            content: replyText,
            timestamp: new Date()
          }]
        };
      }
      return post;
    }));
    
    setReplyText('');
    setReplyingTo(null);
    toast.success('Reply posted!');
  };

  if (!currentUser) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-8 rounded-full bg-blue-500 flex items-center justify-center">
              <span className="text-white text-sm">🏛️</span>
            </div>
            <div>
              <h1 className="text-lg text-gray-900">CivicReport</h1>
              <div className="flex items-center gap-2">
                {isOnline ? (
                  <Wifi className="size-3 text-green-500" />
                ) : (
                  <WifiOff className="size-3 text-red-500" />
                )}
                <span className="text-xs text-gray-500">
                  {isOnline ? 'Online' : 'Offline'}
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <NotificationSystem userType="citizen" />
            <Button variant="outline" size="sm" onClick={onSwitchToAdmin}>
              Admin
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-6 mx-4 mt-2 mb-4 text-xs">
            <TabsTrigger value="home">Home</TabsTrigger>
            <TabsTrigger value="report">Report</TabsTrigger>
            <TabsTrigger value="reports">My Reports</TabsTrigger>
            <TabsTrigger value="awards">Awards</TabsTrigger>
            <TabsTrigger value="leaderboard">Leaders</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
          </TabsList>

          <TabsContent value="home" className="p-4 space-y-4">
            {/* Location Permission Banner */}
            {locationPermission === 'prompt' && (
              <Card className="border-orange-200 bg-orange-50">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <MapPin className="size-6 text-orange-600" />
                      <div>
                        <h3 className="text-sm">Enable Location Access</h3>
                        <p className="text-xs text-gray-600">Get accurate location for reports</p>
                      </div>
                    </div>
                    <Button size="sm" onClick={requestLocationPermission}>
                      Enable
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Report</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-3">
                <Button 
                  variant="outline" 
                  className="h-20 flex-col gap-2"
                  onClick={() => setActiveTab('report')}
                >
                  <Camera className="size-5" />
                  Photo Report
                </Button>
                <Button 
                  variant="outline" 
                  className="h-20 flex-col gap-2"
                  onClick={() => setActiveTab('report')}
                >
                  <Video className="size-5" />
                  Video Report
                </Button>
              </CardContent>
            </Card>

            {/* User Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="size-5 text-yellow-500" />
                  Your Impact
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl text-blue-600">{currentUser.reportsSubmitted}</div>
                    <div className="text-xs text-gray-600">Reports</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl text-purple-600">{currentUser.points}</div>
                    <div className="text-xs text-gray-600">Points</div>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span>Reputation Score</span>
                  <span className="text-green-600">{currentUser.reputation}/100</span>
                </div>
                <Progress value={currentUser.reputation} className="h-2" />
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Flame className="size-4 text-orange-500" />
                    <span className="text-sm">Streak</span>
                  </div>
                  <span className="text-orange-600">{currentUser.streak} days</span>
                </div>
              </CardContent>
            </Card>

            {/* Community Engagement */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="size-5 text-blue-500" />
                  Community Stories
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {communityPosts.map((post) => (
                  <div key={post.id} className="border rounded-lg p-3 bg-white">
                    <div className="flex items-center gap-3 mb-2">
                      <Avatar className="size-8">
                        <AvatarImage src={post.userAvatar} alt={post.userName} />
                        <AvatarFallback>{post.userName.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">{post.userName}</span>
                          <Badge variant="outline" className="text-xs">{post.category}</Badge>
                        </div>
                        <span className="text-xs text-gray-500">{formatTimestamp(post.timestamp)}</span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-700 mb-2">{post.content}</p>
                    {post.image && (
                      <ImageWithFallback 
                        src={post.image} 
                        alt="Community post" 
                        className="w-full h-32 object-cover rounded mb-2"
                      />
                    )}
                    <div className="flex items-center gap-2">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className={`p-1 ${post.liked ? 'text-red-500' : 'text-gray-500'}`}
                        onClick={() => handleLikePost(post.id)}
                      >
                        <Heart className={`size-4 mr-1 ${post.liked ? 'fill-current' : ''}`} />
                        {post.likes}
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="text-gray-500 p-1"
                        onClick={() => setReplyingTo(replyingTo === post.id ? null : post.id)}
                      >
                        <MessageSquare className="size-4 mr-1" />
                        Reply {post.replies.length > 0 && `(${post.replies.length})`}
                      </Button>
                    </div>
                    
                    {/* Replies */}
                    {post.replies.length > 0 && (
                      <div className="mt-3 pl-4 border-l-2 border-gray-100 space-y-2">
                        {post.replies.map((reply) => (
                          <div key={reply.id} className="flex items-start gap-2">
                            <Avatar className="size-6">
                              <AvatarImage src={reply.userAvatar} alt={reply.userName} />
                              <AvatarFallback>{reply.userName.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-medium">{reply.userName}</span>
                                <span className="text-xs text-gray-500">{formatTimestamp(reply.timestamp)}</span>
                              </div>
                              <p className="text-xs text-gray-700">{reply.content}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                    
                    {/* Reply Input */}
                    {replyingTo === post.id && (
                      <div className="mt-3 flex gap-2">
                        <Avatar className="size-6">
                          <AvatarImage src="https://images.unsplash.com/photo-1598207950171-53387c37007a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwcGVvcGxlJTIwcHJvZmlsZSUyMHBob3Rvc3xlbnwxfHx8fDE3NTg4MDUyMDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" />
                          <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 flex gap-2">
                          <Input
                            placeholder="Write a reply..."
                            value={replyText}
                            onChange={(e) => setReplyText(e.target.value)}
                            className="flex-1"
                            onKeyPress={(e) => {
                              if (e.key === 'Enter') {
                                handleReply(post.id);
                              }
                            }}
                          />
                          <Button size="sm" onClick={() => handleReply(post.id)} disabled={!replyText.trim()}>
                            Post
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* WhatsApp Integration */}
            <Card className="border-green-200 bg-green-50">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <Phone className="size-6 text-green-600" />
                  <div>
                    <h3 className="text-sm">Report via WhatsApp</h3>
                    <p className="text-xs text-gray-600">Send photos to +91-8001234567</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="report" className="p-4 space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>
                  {editingReport ? 'Edit Report' : 'Submit New Report'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input
                  placeholder="Report title"
                  value={newReport.title}
                  onChange={(e) => setNewReport(prev => ({ ...prev, title: e.target.value }))}
                />
                
                <Textarea
                  placeholder="Describe the issue in detail..."
                  value={newReport.description}
                  onChange={(e) => setNewReport(prev => ({ ...prev, description: e.target.value }))}
                  rows={4}
                />
                
                <Select 
                  value={newReport.category} 
                  onValueChange={(value) => setNewReport(prev => ({ ...prev, category: value as IssueCategory }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pothole">Potholes / Damaged Roads</SelectItem>
                    <SelectItem value="broken_streetlight">Broken Streetlights</SelectItem>
                    <SelectItem value="damaged_footpath">Damaged Footpaths / Pavements</SelectItem>
                    <SelectItem value="faulty_traffic_signal">Faulty Traffic Signals</SelectItem>
                    <SelectItem value="encroachment">Encroachments on Public Property</SelectItem>
                    <SelectItem value="broken_signage">Broken Signage / Missing Street Signs</SelectItem>
                    <SelectItem value="overflowing_garbage">Overflowing Garbage Bins</SelectItem>
                    <SelectItem value="illegal_dumping">Illegal Dumping of Waste</SelectItem>
                    <SelectItem value="waste_collection">Lack of Waste Collection</SelectItem>
                    <SelectItem value="open_drains">Open Drains / Clogged Sewage</SelectItem>
                    <SelectItem value="dead_animal">Dead Animal Disposal</SelectItem>
                    <SelectItem value="waterlogging">Waterlogging / Flooding</SelectItem>
                    <SelectItem value="burst_water_pipe">Burst Water Pipes</SelectItem>
                    <SelectItem value="contaminated_water">Contaminated Drinking Water</SelectItem>
                    <SelectItem value="low_water_pressure">Low Water Supply Pressure</SelectItem>
                    <SelectItem value="blocked_drains">Blocked Stormwater Drains</SelectItem>
                    <SelectItem value="damaged_park_equipment">Damaged Park Equipment</SelectItem>
                    <SelectItem value="unmaintained_parks">Unmaintained Public Parks</SelectItem>
                    <SelectItem value="tree_cutting">Tree Cutting / Fallen Trees</SelectItem>
                    <SelectItem value="air_noise_pollution">Air or Noise Pollution</SelectItem>
                    <SelectItem value="stray_animals">Stray Animals in Public Spaces</SelectItem>
                    <SelectItem value="broken_cctv">Broken CCTV Cameras</SelectItem>
                    <SelectItem value="poor_street_lighting">Poor Street Lighting (Safety Hazard)</SelectItem>
                    <SelectItem value="illegal_parking">Illegal Parking</SelectItem>
                    <SelectItem value="open_manholes">Open Manholes</SelectItem>
                    <SelectItem value="vandalism">Vandalism / Graffiti</SelectItem>
                    <SelectItem value="mosquito_control">Lack of Mosquito/Fogging Drives</SelectItem>
                    <SelectItem value="unhygienic_toilets">Unhygienic Public Toilets</SelectItem>
                    <SelectItem value="broken_toilets">Broken or Closed Public Toilets</SelectItem>
                    <SelectItem value="biomedical_waste">Overflowing Biomedical Waste</SelectItem>
                    <SelectItem value="animal_menace">Animal Menace</SelectItem>
                    <SelectItem value="broken_bus_shelter">Broken Bus Shelters</SelectItem>
                    <SelectItem value="poor_transport">Poor Public Transport Service</SelectItem>
                    <SelectItem value="footpath_encroachment">Footpath Encroachment</SelectItem>
                    <SelectItem value="traffic_congestion">Traffic Congestion Hotspots</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>

                {/* Photo and Video Upload */}
                <div className="space-y-2">
                  <label className="block text-sm">Photos & Videos</label>
                  <div className="flex gap-2 flex-wrap">
                    {/* Display current images */}
                    {newReport.images.map((image, index) => (
                      <div key={`img-${index}`} className="relative">
                        <ImageWithFallback 
                          src={image} 
                          alt="Report" 
                          className="size-16 object-cover rounded border"
                        />
                        <Button
                          size="sm"
                          variant="destructive"
                          className="absolute -top-1 -right-1 size-5 rounded-full p-0"
                          onClick={() => setNewReport(prev => ({
                            ...prev,
                            images: prev.images.filter((_, i) => i !== index)
                          }))}
                        >
                          ×
                        </Button>
                      </div>
                    ))}
                    
                    {/* Display current videos */}
                    {newReport.videos.map((video, index) => (
                      <div key={`vid-${index}`} className="relative">
                        <video 
                          src={video} 
                          className="size-16 object-cover rounded border"
                          controls={false}
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 rounded">
                          <Video className="size-4 text-white" />
                        </div>
                        <Button
                          size="sm"
                          variant="destructive"
                          className="absolute -top-1 -right-1 size-5 rounded-full p-0"
                          onClick={() => setNewReport(prev => ({
                            ...prev,
                            videos: prev.videos.filter((_, i) => i !== index)
                          }))}
                        >
                          ×
                        </Button>
                      </div>
                    ))}
                    
                    {/* Upload buttons */}
                    <label className="size-16 border-2 border-dashed border-gray-300 rounded flex flex-col items-center justify-center cursor-pointer hover:border-gray-400">
                      <Camera className="size-4 text-gray-400" />
                      <span className="text-xs text-gray-400">Photo</span>
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        className="hidden"
                        onChange={handleImageUpload}
                      />
                    </label>
                    
                    <label className="size-16 border-2 border-dashed border-gray-300 rounded flex flex-col items-center justify-center cursor-pointer hover:border-gray-400">
                      <Video className="size-4 text-gray-400" />
                      <span className="text-xs text-gray-400">Video</span>
                      <input
                        type="file"
                        multiple
                        accept="video/*"
                        className="hidden"
                        onChange={handleVideoUpload}
                      />
                    </label>
                    
                    <Button
                      variant="outline"
                      size="sm"
                      className="size-16 flex-col gap-1"
                      onClick={capturePhoto}
                    >
                      <Camera className="size-4" />
                      <span className="text-xs">Capture</span>
                    </Button>
                  </div>
                </div>

                {/* Location */}
                <div className="space-y-2">
                  <label className="block text-sm">Location</label>
                  <LocationPicker
                    onLocationSelect={handleLocationSelect}
                    initialLocation={newReport.location}
                    placeholder="Search for a location or click on the map to select..."
                  />
                </div>

                {/* Voice Recording */}
                <div className="space-y-2">
                  <label className="block text-sm">Voice Note</label>
                  <div className="space-y-2">
                    <Button
                      variant={isRecording ? "destructive" : "outline"}
                      onClick={isRecording ? stopRecording : startRecording}
                      className="w-full"
                    >
                      {isRecording ? (
                        <>
                          <MicOff className="size-4 mr-2" />
                          Stop Recording ({recordingTime}s)
                        </>
                      ) : (
                        <>
                          <Mic className="size-4 mr-2" />
                          Start Recording
                        </>
                      )}
                    </Button>
                    
                    {audioUrl && (
                      <div className="p-2 bg-gray-50 rounded flex items-center gap-2">
                        <audio controls src={audioUrl} className="flex-1" />
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setAudioUrl('')}
                        >
                          Remove
                        </Button>
                      </div>
                    )}
                  </div>
                </div>

                <Button onClick={handleSubmitReport} className="w-full">
                  <Send className="size-4 mr-2" />
                  {editingReport ? 'Update Report' : 'Submit Report'}
                </Button>
                
                {editingReport && (
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      setEditingReport(null);
                      setNewReport({
                        title: '',
                        description: '',
                        category: '' as IssueCategory,
                        images: [],
                        videos: [],
                        location: { lat: 12.9716, lng: 77.5946, address: 'Current Location' }
                      });
                      setAudioUrl('');
                    }}
                    className="w-full"
                  >
                    Cancel Edit
                  </Button>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports" className="p-4 space-y-4">
            {userReports.map(report => (
              <Card key={report.id}>
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-medium">{report.title}</h3>
                    <div className="flex items-center gap-2">
                      <Badge className={`${getStatusColor(report.status)} text-white`}>
                        {getStatusIcon(report.status)}
                        <span className="ml-1 capitalize">{report.status.replace('_', ' ')}</span>
                      </Badge>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{report.description}</p>
                  
                  {(report.images.length > 0 || report.videos.length > 0) && (
                    <div className="flex gap-2 mb-3">
                      {report.images.slice(0, 3).map((image, index) => (
                        <ImageWithFallback
                          key={`img-${index}`}
                          src={image}
                          alt="Report"
                          className="size-12 object-cover rounded"
                        />
                      ))}
                      {report.videos.slice(0, 2).map((video, index) => (
                        <div key={`vid-${index}`} className="relative">
                          <video 
                            src={video} 
                            className="size-12 object-cover rounded"
                            controls={false}
                          />
                          <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 rounded">
                            <Video className="size-3 text-white" />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  <div className="flex justify-between items-center text-xs text-gray-500 mb-2">
                    <span>{new Date(report.createdAt).toLocaleDateString()}</span>
                    <Badge variant="outline">{formatCategory(report.category)}</Badge>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <button 
                      onClick={() => handleUpvote(report.id)}
                      className="flex items-center gap-1 hover:text-blue-600 text-xs"
                    >
                      <ThumbsUp className="size-3" />
                      {report.upvotes}
                    </button>
                    
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleEditReport(report)}
                      >
                        <Edit3 className="size-3" />
                      </Button>
                      
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button size="sm" variant="outline">
                            <Trash2 className="size-3" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Delete Report</AlertDialogTitle>
                            <AlertDialogDescription>
                              Are you sure you want to delete this report? This action cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleDeleteReport(report.id)}>
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* Awards Tab (Combined Achievements & Rewards) */}
          <TabsContent value="awards" className="p-4 space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="size-5 text-purple-500" />
                  Achievements & Rewards
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {currentUser.achievements && currentUser.achievements.length > 0 ? (
                  currentUser.achievements.map(achievement => (
                   <div key={achievement.id} className="space-y-2">
                     <div className="flex items-center justify-between">
                       <div className="flex items-center gap-3">
                         <div className="text-2xl">{achievement.icon}</div>
                         <div>
                           <div className="flex items-center gap-2">
                             <span className="text-sm">{achievement.name}</span>
                             <Badge className={`text-xs ${getRarityColor(achievement.rarity)}`}>
                               {achievement.rarity}
                             </Badge>
                           </div>
                           <p className="text-xs text-gray-600">{achievement.description}</p>
                         </div>
                       </div>
                       <div className="text-right">
                         {achievement.completed ? (
                           <CheckCircle className="size-5 text-green-500" />
                         ) : (
                           <div className="text-xs text-gray-500">
                             {achievement.progress}/{achievement.target}
                           </div>
                         )}
                       </div>
                     </div>
                     
                     {!achievement.completed && (
                       <div className="space-y-1">
                         <Progress 
                           value={(achievement.progress / achievement.target) * 100} 
                           className="h-2" 
                         />
                         <div className="flex justify-between text-xs text-gray-500">
                           <span>Progress: {achievement.progress}/{achievement.target}</span>
                           <span>{achievement.points} points</span>
                         </div>
                       </div>
                     )}
                   </div>
                  ))
                ) : (
                  <div className="text-center py-4 text-gray-500">
                    <Award className="size-8 mx-auto mb-2 text-gray-400" />
                    <p className="text-sm">No achievements yet</p>
                    <p className="text-xs">Submit your first report to get started!</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Achievement Categories */}
            <Card>
              <CardHeader>
                <CardTitle>Achievement Categories</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-blue-50 rounded">
                    <Camera className="size-8 text-blue-600 mx-auto mb-2" />
                    <h4 className="font-medium">Reporter</h4>
                    <p className="text-xs text-gray-600">Submit issue reports</p>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded">
                    <Target className="size-8 text-green-600 mx-auto mb-2" />
                    <h4 className="font-medium">Accuracy</h4>
                    <p className="text-xs text-gray-600">High-quality reports</p>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded">
                    <Heart className="size-8 text-purple-600 mx-auto mb-2" />
                    <h4 className="font-medium">Engagement</h4>
                    <p className="text-xs text-gray-600">Community interaction</p>
                  </div>
                  <div className="text-center p-4 bg-yellow-50 rounded">
                    <Crown className="size-8 text-yellow-600 mx-auto mb-2" />
                    <h4 className="font-medium">Special</h4>
                    <p className="text-xs text-gray-600">Unique accomplishments</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Rewards Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Gift className="size-5 text-green-600" />
                  Redeem Your Points
                </CardTitle>
                <p className="text-sm text-gray-600 mt-1">
                  You have {currentUser.points} points available for redemption
                </p>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-4">
                {/* Coffee Shop Voucher */}
                <Card className="border border-gray-200">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="size-10 bg-orange-100 rounded-full flex items-center justify-center">
                        <span className="text-xl">☕</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-sm font-medium">Coffee Shop Voucher</h3>
                        <p className="text-xs text-gray-600">₹100 voucher at local coffee shops</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mb-3">
                      <Badge variant="outline" className="text-xs">Local Business</Badge>
                      <span className="text-xs text-gray-500">25 available</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-lg text-blue-600">500 points</span>
                      <Button 
                        size="sm" 
                        className="bg-black text-white px-6"
                        disabled={currentUser.points < 500}
                      >
                        Redeem
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Free Bus Pass */}
                <Card className="border border-gray-200">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="size-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-xl">🚌</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-sm font-medium">Free Bus Pass</h3>
                        <p className="text-xs text-gray-600">1 week free public transport</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mb-3">
                      <Badge variant="outline" className="text-xs">Transport</Badge>
                      <span className="text-xs text-gray-500">10 available</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-lg text-blue-600">750 points</span>
                      <Button 
                        size="sm" 
                        className="bg-black text-white px-6"
                        disabled={currentUser.points < 750}
                      >
                        Redeem
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Plant a Tree */}
                <Card className="border border-gray-200">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="size-10 bg-green-100 rounded-full flex items-center justify-center">
                        <span className="text-xl">🌱</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-sm font-medium">Plant a Tree</h3>
                        <p className="text-xs text-gray-600">We plant a tree in your name</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mb-3">
                      <Badge variant="outline" className="text-xs">Environment</Badge>
                      <span className="text-xs text-gray-500">50 available</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-lg text-blue-600">300 points</span>
                      <Button 
                        size="sm" 
                        className="bg-black text-white px-6"
                        disabled={currentUser.points < 300}
                      >
                        Redeem
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* City Hall Tour */}
                <Card className="border border-gray-200">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="size-10 bg-purple-100 rounded-full flex items-center justify-center">
                        <span className="text-xl">🏛️</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-sm font-medium">City Hall Tour</h3>
                        <p className="text-xs text-gray-600">Exclusive guided tour of city facilities</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mb-3">
                      <Badge variant="outline" className="text-xs">Experience</Badge>
                      <span className="text-xs text-gray-500">5 available</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-lg text-blue-600">1000 points</span>
                      <Button 
                        size="sm" 
                        className="bg-black text-white px-6"
                        disabled={currentUser.points < 1000}
                      >
                        Redeem
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Leaderboard Tab */}
          <TabsContent value="leaderboard" className="p-4 space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="size-5 text-yellow-500" />
                  Community Leaderboard
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {leaderboard.map((leader, index) => {
                  const profilePhotos = [
                    'https://images.unsplash.com/photo-1598207950171-53387c37007a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwcGVvcGxlJTIwcHJvZmlsZSUyMHBob3Rvc3xlbnwxfHx8fDE3NTg4MDUyMDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
                    'https://images.unsplash.com/photo-1570095354203-130e525ae0e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhwcm9mZXNzaW9uYWwlMjBwZW9wbGUlMjBwb3J0cmFpdHN8ZW58MXx8fHwxNzU4ODIzODQzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
                    'https://images.unsplash.com/flagged/photo-1563716297001-0e6cdade0198?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjBwZW9wbGUlMjBncm91cHxlbnwxfHx8fDE3NTg4MDUyMDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
                    'https://images.unsplash.com/photo-1598207950171-53387c37007a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwcGVvcGxlJTIwcHJvZmlsZSUyMHBob3Rvc3xlbnwxfHx8fDE3NTg4MDUyMDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
                    'https://images.unsplash.com/photo-1573497701119-52dbe8832c17?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHByb2Zlc3Npb25hbCUyMHdvbWFufGVufDF8fHx8MTc1ODc3MjU0N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
                    'https://images.unsplash.com/photo-1659367555211-b67cbbace03a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NTg4MjM5MDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
                    'https://images.unsplash.com/photo-1722149493669-30098ef78f9f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMHBlcnNvbnxlbnwxfHx8fDE3NTg4MTM5OTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
                    'https://images.unsplash.com/photo-1717156334633-692c29237b3f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZW5pb3IlMjBwZXJzb24lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NTg4MjM5MTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
                  ];
                  return (
                    <div key={leader.id} className={`flex items-center gap-3 p-3 rounded ${
                      leader.id === currentUser.id ? 'bg-blue-50 border border-blue-200' : 'bg-gray-50'
                    }`}>
                      <div className={`size-8 rounded-full flex items-center justify-center text-sm
                        ${index === 0 ? 'bg-yellow-500 text-white' : 
                          index === 1 ? 'bg-gray-400 text-white' : 
                          index === 2 ? 'bg-orange-400 text-white' :
                          'bg-gray-200 text-gray-700'}`}>
                        {index < 3 ? <Medal className="size-4" /> : index + 1}
                      </div>
                      <Avatar className="size-10">
                        <AvatarImage src={profilePhotos[index % profilePhotos.length]} alt={leader.name} />
                        <AvatarFallback>{leader.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="text-sm">{leader.name}</div>
                        <div className="text-xs text-gray-600">{leader.reportsSubmitted} reports</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-purple-600">{leader.points}</div>
                        <div className="text-xs text-gray-600">points</div>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            {/* Leaderboard Categories */}
            <div className="grid grid-cols-1 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-center">🥇 Most Reports</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <h3 className="font-bold">Priya Sharma</h3>
                  <p className="text-2xl text-blue-600">23 reports</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-center">🎯 Best Accuracy</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <h3 className="font-bold">Rajesh Kumar</h3>
                  <p className="text-2xl text-green-600">93% accurate</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-center">⚡ Rising Star</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <h3 className="font-bold">Meera Patel</h3>
                  <p className="text-2xl text-purple-600">+45% this week</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Rewards Tab */}
          <TabsContent value="rewards" className="p-4 space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Gift className="size-5 text-green-600" />
                  Redeem Your Points
                </CardTitle>
                <p className="text-sm text-gray-600 mt-1">
                  You have {currentUser.points} points available for redemption
                </p>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-4">
                {/* Coffee Shop Voucher */}
                <Card className="border border-gray-200">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="size-10 bg-orange-100 rounded-full flex items-center justify-center">
                        <span className="text-xl">☕</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-sm font-medium">Coffee Shop Voucher</h3>
                        <p className="text-xs text-gray-600">₹100 voucher at local coffee shops</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mb-3">
                      <Badge variant="outline" className="text-xs">Local Business</Badge>
                      <span className="text-xs text-gray-500">25 available</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-lg text-blue-600">500 points</span>
                      <Button 
                        size="sm" 
                        className="bg-black text-white px-6"
                        disabled={currentUser.points < 500}
                      >
                        Redeem
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Free Bus Pass */}
                <Card className="border border-gray-200">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="size-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-xl">🚌</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-sm font-medium">Free Bus Pass</h3>
                        <p className="text-xs text-gray-600">1 week free public transport</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mb-3">
                      <Badge variant="outline" className="text-xs">Transport</Badge>
                      <span className="text-xs text-gray-500">10 available</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-lg text-blue-600">750 points</span>
                      <Button 
                        size="sm" 
                        className="bg-black text-white px-6"
                        disabled={currentUser.points < 750}
                      >
                        Redeem
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Plant a Tree */}
                <Card className="border border-gray-200">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="size-10 bg-green-100 rounded-full flex items-center justify-center">
                        <span className="text-xl">🌱</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-sm font-medium">Plant a Tree</h3>
                        <p className="text-xs text-gray-600">We plant a tree in your name</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mb-3">
                      <Badge variant="outline" className="text-xs">Environment</Badge>
                      <span className="text-xs text-gray-500">50 available</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-lg text-blue-600">300 points</span>
                      <Button 
                        size="sm" 
                        className="bg-black text-white px-6"
                        disabled={currentUser.points < 300}
                      >
                        Redeem
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* City Hall Tour */}
                <Card className="border border-gray-200">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="size-10 bg-purple-100 rounded-full flex items-center justify-center">
                        <span className="text-xl">🏛️</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-sm font-medium">City Hall Tour</h3>
                        <p className="text-xs text-gray-600">Exclusive guided tour of city facilities</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mb-3">
                      <Badge variant="outline" className="text-xs">Experience</Badge>
                      <span className="text-xs text-gray-500">5 available</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-lg text-blue-600">1000 points</span>
                      <Button 
                        size="sm" 
                        className="bg-black text-white px-6"
                        disabled={currentUser.points < 1000}
                      >
                        Redeem
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>

            {/* Coming Soon */}
            <Card>
              <CardHeader>
                <CardTitle>Coming Soon</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-yellow-50 rounded">
                    <div className="text-2xl mb-2">🏆</div>
                    <h4 className="font-medium text-sm">Annual Award Ceremony</h4>
                    <p className="text-xs text-gray-600 mt-1">Recognition for top contributors</p>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded">
                    <div className="text-2xl mb-2">📱</div>
                    <h4 className="font-medium text-sm">Premium App Features</h4>
                    <p className="text-xs text-gray-600 mt-1">Advanced reporting tools</p>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded">
                    <div className="text-2xl mb-2">🎫</div>
                    <h4 className="font-medium text-sm">Community Events</h4>
                    <p className="text-xs text-gray-600 mt-1">Exclusive civic workshops</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="profile" className="p-4 space-y-4">
            {/* Profile Card */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-4 mb-4">
                  <Avatar className="size-16">
                    <AvatarImage src="https://images.unsplash.com/photo-1598207950171-53387c37007a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwcGVvcGxlJTIwcHJvZmlsZSUyMHBob3Rvc3xlbnwxfHx8fDE3NTg4MDUyMDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" />
                    <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h2 className="text-lg">{currentUser.name}</h2>
                    <p className="text-sm text-gray-600">{currentUser.phone}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="size-4 text-yellow-500 fill-current" />
                      <span className="text-sm">{currentUser.reputation}/100</span>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-center mb-4">
                  <div className="bg-blue-50 p-3 rounded">
                    <div className="text-2xl text-blue-600">{currentUser.reportsSubmitted}</div>
                    <div className="text-xs text-gray-600">Reports</div>
                  </div>
                  <div className="bg-green-50 p-3 rounded">
                    <div className="text-2xl text-green-600">{currentUser.points}</div>
                    <div className="text-xs text-gray-600">Points</div>
                  </div>
                </div>

                {/* Streaks and Engagement */}
                <div className="grid grid-cols-2 gap-4 text-center mb-4">
                  <div className="bg-orange-50 p-3 rounded">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Flame className="size-4 text-orange-500" />
                      <div className="text-lg text-orange-600">{currentUser.streak}</div>
                    </div>
                    <div className="text-xs text-gray-600">Day Streak</div>
                  </div>
                  <div className="bg-purple-50 p-3 rounded">
                    <div className="text-lg text-purple-600">{currentUser.communityEngagement}</div>
                    <div className="text-xs text-gray-600">Community Score</div>
                  </div>
                </div>

                {/* Referrals */}
                <div className="bg-indigo-50 p-3 rounded text-center">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <UserPlus className="size-4 text-indigo-500" />
                    <div className="text-lg text-indigo-600">{currentUser.referrals}</div>
                  </div>
                  <div className="text-xs text-gray-600">Friends Referred</div>
                  <Button size="sm" variant="outline" className="mt-2">
                    <Share2 className="size-3 mr-1" />
                    Invite Friends
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}