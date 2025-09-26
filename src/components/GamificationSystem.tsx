import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { 
  Trophy, 
  Star, 
  Award, 
  Target, 
  TrendingUp, 
  Users, 
  Medal,
  Crown,
  Zap,
  Shield,
  Camera,
  MapPin,
  CheckCircle,
  Heart,
  Gift
} from 'lucide-react';

interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  category: 'reporter' | 'accuracy' | 'engagement' | 'special';
  requirement: number;
  progress: number;
  unlocked: boolean;
  points: number;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

interface LeaderboardUser {
  id: string;
  name: string;
  avatar: string;
  points: number;
  reputation: number;
  reportsSubmitted: number;
  accuracyRate: number;
  rank: number;
  badge: string;
  trend: 'up' | 'down' | 'same';
}

export function GamificationSystem() {
  const [activeTab, setActiveTab] = useState<'achievements' | 'leaderboard' | 'rewards'>('achievements');

  const achievements: Achievement[] = [
    {
      id: 'first-report',
      name: 'First Reporter',
      description: 'Submit your first civic issue report',
      icon: <Camera className="size-6 text-blue-500" />,
      category: 'reporter',
      requirement: 1,
      progress: 1,
      unlocked: true,
      points: 10,
      rarity: 'common'
    },
    {
      id: 'eagle-eye',
      name: 'Eagle Eye',
      description: 'Submit 10 accurate reports',
      icon: <Target className="size-6 text-green-500" />,
      category: 'accuracy',
      requirement: 10,
      progress: 8,
      unlocked: false,
      points: 50,
      rarity: 'rare'
    },
    {
      id: 'location-master',
      name: 'Location Master',
      description: 'Report issues from 5 different areas',
      icon: <MapPin className="size-6 text-purple-500" />,
      category: 'engagement',
      requirement: 5,
      progress: 3,
      unlocked: false,
      points: 30,
      rarity: 'rare'
    },
    {
      id: 'community-hero',
      name: 'Community Hero',
      description: 'Get 100 upvotes from other citizens',
      icon: <Heart className="size-6 text-red-500" />,
      category: 'engagement',
      requirement: 100,
      progress: 67,
      unlocked: false,
      points: 100,
      rarity: 'epic'
    },
    {
      id: 'quick-reporter',
      name: 'Quick Reporter',
      description: 'Submit 3 reports in one day',
      icon: <Zap className="size-6 text-yellow-500" />,
      category: 'special',
      requirement: 3,
      progress: 2,
      unlocked: false,
      points: 25,
      rarity: 'common'
    },
    {
      id: 'civic-champion',
      name: 'Civic Champion',
      description: 'Reach 1000 reputation points',
      icon: <Crown className="size-6 text-yellow-600" />,
      category: 'special',
      requirement: 1000,
      progress: 785,
      unlocked: false,
      points: 200,
      rarity: 'legendary'
    }
  ];

  const leaderboard: LeaderboardUser[] = [
    {
      id: '1',
      name: 'Priya Sharma',
      avatar: '/api/placeholder/40/40',
      points: 1250,
      reputation: 95,
      reportsSubmitted: 23,
      accuracyRate: 91,
      rank: 1,
      badge: 'Gold Reporter',
      trend: 'up'
    },
    {
      id: '2',
      name: 'Rajesh Kumar',
      avatar: '/api/placeholder/40/40',
      points: 890,
      reputation: 87,
      reportsSubmitted: 15,
      accuracyRate: 93,
      rank: 2,
      badge: 'Silver Reporter',
      trend: 'same'
    },
    {
      id: '3',
      name: 'Anita Reddy',
      avatar: '/api/placeholder/40/40',
      points: 675,
      reputation: 82,
      reportsSubmitted: 12,
      accuracyRate: 88,
      rank: 3,
      badge: 'Bronze Reporter',
      trend: 'up'
    },
    {
      id: '4',
      name: 'Vikram Singh',
      avatar: '/api/placeholder/40/40',
      points: 540,
      reputation: 78,
      reportsSubmitted: 18,
      accuracyRate: 75,
      rank: 4,
      badge: 'Active Citizen',
      trend: 'down'
    },
    {
      id: '5',
      name: 'Meera Patel',
      avatar: '/api/placeholder/40/40',
      points: 425,
      reputation: 71,
      reportsSubmitted: 9,
      accuracyRate: 89,
      rank: 5,
      badge: 'Rising Star',
      trend: 'up'
    }
  ];

  const rewards = [
    {
      id: 'coffee-voucher',
      name: 'Coffee Shop Voucher',
      description: '₹100 voucher at local coffee shops',
      cost: 500,
      category: 'Local Business',
      available: 25,
      icon: '☕'
    },
    {
      id: 'public-transport',
      name: 'Free Bus Pass',
      description: '1 week free public transport',
      cost: 750,
      category: 'Transport',
      available: 10,
      icon: '🚌'
    },
    {
      id: 'plant-sapling',
      name: 'Plant a Tree',
      description: 'We plant a tree in your name',
      cost: 300,
      category: 'Environment',
      available: 50,
      icon: '🌱'
    },
    {
      id: 'civic-tour',
      name: 'City Hall Tour',
      description: 'Exclusive guided tour of city facilities',
      cost: 1000,
      category: 'Experience',
      available: 5,
      icon: '🏛️'
    }
  ];

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'border-gray-300 bg-gray-50';
      case 'rare': return 'border-blue-300 bg-blue-50';
      case 'epic': return 'border-purple-300 bg-purple-50';
      case 'legendary': return 'border-yellow-300 bg-yellow-50';
      default: return 'border-gray-300 bg-gray-50';
    }
  };

  const getRarityBadgeColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'bg-gray-500';
      case 'rare': return 'bg-blue-500';
      case 'epic': return 'bg-purple-500';
      case 'legendary': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="size-3 text-green-500" />;
      case 'down': return <TrendingUp className="size-3 text-red-500 rotate-180" />;
      default: return <div className="size-3" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Gamification Header */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Civic Engagement Rewards</h2>
              <p className="text-gray-600">Earn points, unlock achievements, and make your city better!</p>
            </div>
            <div className="text-right">
              <div className="text-3xl text-blue-600">1,250</div>
              <div className="text-sm text-gray-600">Your Points</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex gap-2">
        <Button 
          variant={activeTab === 'achievements' ? 'default' : 'outline'}
          onClick={() => setActiveTab('achievements')}
        >
          <Trophy className="size-4 mr-2" />
          Achievements
        </Button>
        <Button 
          variant={activeTab === 'leaderboard' ? 'default' : 'outline'}
          onClick={() => setActiveTab('leaderboard')}
        >
          <Users className="size-4 mr-2" />
          Leaderboard
        </Button>
        <Button 
          variant={activeTab === 'rewards' ? 'default' : 'outline'}
          onClick={() => setActiveTab('rewards')}
        >
          <Gift className="size-4 mr-2" />
          Rewards
        </Button>
      </div>

      {/* Achievements Tab */}
      {activeTab === 'achievements' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map(achievement => (
              <Card 
                key={achievement.id} 
                className={`${getRarityColor(achievement.rarity)} ${achievement.unlocked ? 'border-green-500' : ''}`}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded ${achievement.unlocked ? 'bg-green-100' : 'bg-gray-100'}`}>
                        {achievement.unlocked ? (
                          <CheckCircle className="size-6 text-green-600" />
                        ) : (
                          achievement.icon
                        )}
                      </div>
                      <div>
                        <h3 className="font-medium">{achievement.name}</h3>
                        <Badge className={`${getRarityBadgeColor(achievement.rarity)} text-white text-xs`}>
                          {achievement.rarity.toUpperCase()}
                        </Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">{achievement.points}pts</div>
                    </div>
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-3">{achievement.description}</p>
                  
                  {!achievement.unlocked && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span>Progress</span>
                        <span>{achievement.progress}/{achievement.requirement}</span>
                      </div>
                      <Progress 
                        value={(achievement.progress / achievement.requirement) * 100} 
                        className="h-2"
                      />
                    </div>
                  )}
                  
                  {achievement.unlocked && (
                    <div className="flex items-center gap-2 text-green-600 text-sm">
                      <CheckCircle className="size-4" />
                      <span>Unlocked!</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Achievement Categories */}
          <Card>
            <CardHeader>
              <CardTitle>Achievement Categories</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded">
                  <Camera className="size-8 text-blue-600 mx-auto mb-2" />
                  <h4 className="font-medium">Reporter</h4>
                  <p className="text-sm text-gray-600">Submit issue reports</p>
                </div>
                <div className="text-center p-4 bg-green-50 rounded">
                  <Target className="size-8 text-green-600 mx-auto mb-2" />
                  <h4 className="font-medium">Accuracy</h4>
                  <p className="text-sm text-gray-600">High-quality reports</p>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded">
                  <Heart className="size-8 text-purple-600 mx-auto mb-2" />
                  <h4 className="font-medium">Engagement</h4>
                  <p className="text-sm text-gray-600">Community interaction</p>
                </div>
                <div className="text-center p-4 bg-yellow-50 rounded">
                  <Crown className="size-8 text-yellow-600 mx-auto mb-2" />
                  <h4 className="font-medium">Special</h4>
                  <p className="text-sm text-gray-600">Unique accomplishments</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Leaderboard Tab */}
      {activeTab === 'leaderboard' && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="size-5 text-yellow-500" />
                Top Contributors This Month
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {leaderboard.map((user, index) => (
                  <div 
                    key={user.id} 
                    className={`flex items-center gap-4 p-4 rounded border ${
                      index < 3 ? 'bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200' : 'bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`size-8 rounded-full flex items-center justify-center ${
                        index === 0 ? 'bg-yellow-500 text-white' :
                        index === 1 ? 'bg-gray-400 text-white' :
                        index === 2 ? 'bg-orange-400 text-white' : 'bg-gray-200'
                      }`}>
                        {index < 3 ? (
                          <Medal className="size-4" />
                        ) : (
                          user.rank
                        )}
                      </div>
                      <Avatar className="size-10">
                        <AvatarImage src={user.avatar} alt={user.name} />
                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-medium">{user.name}</h4>
                        <Badge variant="outline" className="text-xs">
                          {user.badge}
                        </Badge>
                      </div>
                    </div>

                    <div className="flex-1 grid grid-cols-4 gap-4 text-center">
                      <div>
                        <div className="text-lg font-semibold text-blue-600">{user.points}</div>
                        <div className="text-xs text-gray-600">Points</div>
                      </div>
                      <div>
                        <div className="text-lg font-semibold text-green-600">{user.reputation}</div>
                        <div className="text-xs text-gray-600">Reputation</div>
                      </div>
                      <div>
                        <div className="text-lg font-semibold text-purple-600">{user.reportsSubmitted}</div>
                        <div className="text-xs text-gray-600">Reports</div>
                      </div>
                      <div>
                        <div className="text-lg font-semibold text-orange-600">{user.accuracyRate}%</div>
                        <div className="text-xs text-gray-600">Accuracy</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {getTrendIcon(user.trend)}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Leaderboard Categories */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
        </div>
      )}

      {/* Rewards Tab */}
      {activeTab === 'rewards' && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Redeem Your Points</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {rewards.map(reward => (
                  <Card key={reward.id} className="border-2 hover:border-blue-300 transition-colors">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <div className="text-4xl">{reward.icon}</div>
                        <div className="flex-1">
                          <h4 className="font-medium">{reward.name}</h4>
                          <p className="text-sm text-gray-600 mb-2">{reward.description}</p>
                          <div className="flex items-center justify-between">
                            <Badge variant="outline">{reward.category}</Badge>
                            <span className="text-xs text-gray-500">{reward.available} available</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-4">
                        <div className="text-lg font-bold text-blue-600">{reward.cost} points</div>
                        <Button 
                          size="sm" 
                          disabled={1250 < reward.cost}
                          variant={1250 >= reward.cost ? "default" : "outline"}
                        >
                          {1250 >= reward.cost ? "Redeem" : "Need more points"}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Rewards */}
          <Card>
            <CardHeader>
              <CardTitle>Coming Soon</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded">
                  <div className="text-2xl mb-2">🏆</div>
                  <h4 className="font-medium">Annual Award Ceremony</h4>
                  <p className="text-sm text-gray-600">Recognition for top contributors</p>
                </div>
                <div className="text-center p-4 bg-green-50 rounded">
                  <div className="text-2xl mb-2">📱</div>
                  <h4 className="font-medium">Premium App Features</h4>
                  <p className="text-sm text-gray-600">Advanced reporting tools</p>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded">
                  <div className="text-2xl mb-2">🎫</div>
                  <h4 className="font-medium">Community Events</h4>
                  <p className="text-sm text-gray-600">Exclusive civic workshops</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}