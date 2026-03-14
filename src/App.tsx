/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Home, 
  Search, 
  PlusSquare, 
  MessageCircle, 
  User, 
  Settings, 
  Flame, 
  Wallet, 
  Heart, 
  Gift, 
  X,
  Play,
  ChevronRight,
  BadgeCheck,
  Video,
  ArrowRightLeft,
  Share2,
  Smile,
  MoreVertical,
  LogOut,
  CreditCard,
  History,
  Bell,
  Send,
  Camera,
  Music,
  Hash,
  TrendingUp,
  DollarSign,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- MOCK DATA ---
const CURRENT_USER = {
  name: 'Tushar Yadav',
  handle: '@tusharyadav',
  followers: 2000000, 
  following: 352,
  likes: '1.5M',
  balance: 542.50,
  avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
  isVerified: true
};

const LIVE_COMMENTS = [
  { id: 1, name: 'Rohit', text: '5,640', isGift: true, icon: '🔥' },
  { id: 2, name: 'Mahesh', text: '2985', isGift: true, icon: '🔥' },
  { id: 3, name: 'Krish', text: '1251', isGift: true, icon: '💎' },
  { id: 4, name: 'Johnny.', text: '❤️', isGift: false },
  { id: 5, name: 'Sita:', text: 'Wow!', isGift: false },
  { id: 6, name: 'Rahul:', text: 'Great!', isGift: false },
  { id: 7, name: 'Abhi:', text: '🔥🔥🔥', isGift: false },
  { id: 8, name: 'Vikram:', text: 'Hello 👋', isGift: false },
];

const FEED_VIDEOS = [
  {
    id: 1,
    user: '@tusharyadav',
    name: 'Tushar Yadav',
    caption: '#trending #viral #india',
    likes: '25.8k',
    comments: '3,203',
    shares: '1,200',
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
    isVerified: true
  },
  {
    id: 2,
    user: '@ankitsharma',
    name: 'Ankit Sharma',
    caption: 'New dance moves! 🕺 #dance #fun',
    likes: '12.4k',
    comments: '1,502',
    shares: '800',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    isVerified: true
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('profile');
  const [activeModal, setActiveModal] = useState<string | null>(null); 

  const handleGoLive = () => {
    if (CURRENT_USER.followers >= 1000) {
      setActiveModal('live');
    } else {
      alert("You need at least 1000 followers to go live!");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-950 font-sans p-4">
      {/* Mobile Device Container */}
      <div className="relative w-full max-w-[390px] h-[844px] bg-black text-white overflow-hidden shadow-2xl rounded-[3rem] border-[8px] border-gray-900 flex flex-col">
        
        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto hide-scrollbar pb-20">
          {activeTab === 'home' && <HomeFeed onGoLive={handleGoLive} />}
          {activeTab === 'search' && <SearchScreen />}
          {activeTab === 'inbox' && <InboxScreen />}
          {activeTab === 'profile' && (
            <ProfileScreen 
              user={CURRENT_USER} 
              onOpenWallet={() => setActiveModal('wallet')}
              onOpenSettings={() => setActiveModal('settings')}
              onGoLive={handleGoLive}
            />
          )}
        </div>

        {/* Bottom Navigation */}
        <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} onUpload={() => setActiveModal('upload')} />

        {/* Modals */}
        <AnimatePresence>
          {activeModal === 'live' && <LiveScreen user={CURRENT_USER} onClose={() => setActiveModal(null)} />}
          {activeModal === 'wallet' && <WalletScreen balance={CURRENT_USER.balance} onClose={() => setActiveModal(null)} />}
          {activeModal === 'settings' && <SettingsScreen onClose={() => setActiveModal(null)} onOpenWallet={() => setActiveModal('wallet')} />}
          {activeModal === 'upload' && <UploadScreen onClose={() => setActiveModal(null)} />}
        </AnimatePresence>
      </div>

      <style>{`.hide-scrollbar::-webkit-scrollbar { display: none; }`}</style>
    </div>
  );
}

/* =========================================
   UI COMPONENTS
========================================= */

const TikiLogo = () => (
  <div className="flex flex-col items-center justify-center">
    <div className="flex items-center">
      <div className="relative">
        <Flame className="w-7 h-7 text-orange-500 fill-orange-500 animate-pulse" />
        <div className="absolute inset-0 bg-orange-500 blur-md opacity-30"></div>
      </div>
      <h1 className="text-2xl font-black italic tracking-tighter ml-1">
        <span className="text-blue-400">T</span>
        <span className="text-white">i</span>
        <span className="text-pink-500">ki</span>
      </h1>
    </div>
    <span className="text-[9px] font-bold tracking-[0.2em] text-yellow-400 -mt-1 uppercase">India</span>
  </div>
);

const BottomNav = ({ activeTab, setActiveTab, onUpload }: { activeTab: string, setActiveTab: (t: string) => void, onUpload: () => void }) => {
  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'search', icon: Search, label: 'Search' },
    { id: 'upload', icon: PlusSquare, label: 'Upload', isSpecial: true },
    { id: 'inbox', icon: MessageCircle, label: 'Inbox' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="absolute bottom-0 w-full h-20 bg-black/90 backdrop-blur-md border-t border-gray-800/50 flex justify-around items-center px-2 pb-4 z-40">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        
        if (item.isSpecial) {
          return (
            <button key={item.id} onClick={onUpload} className="relative group active:scale-90 transition-transform">
               <div className="w-11 h-7 bg-gradient-to-r from-cyan-400 via-white to-pink-500 rounded-lg flex items-center justify-center">
                 <div className="w-[85%] h-[85%] bg-black rounded-md flex items-center justify-center">
                    <PlusSquare className="w-5 h-5 text-white" />
                 </div>
               </div>
            </button>
          );
        }

        return (
          <button 
            key={item.id} 
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center space-y-1 w-14 transition-colors ${isActive ? 'text-white' : 'text-gray-500'}`}
          >
            <Icon className={`w-6 h-6 ${isActive ? 'fill-current' : ''}`} />
            <span className="text-[9px] font-medium">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
};

/* =========================================
   SCREENS
========================================= */

const HomeFeed = ({ onGoLive }: { onGoLive: () => void }) => {
  return (
    <div className="h-full relative">
      {/* Top Bar */}
      <div className="absolute top-0 w-full flex justify-between items-center p-5 z-50 bg-gradient-to-b from-black/50 to-transparent">
        <TikiLogo />
        <div className="flex space-x-4">
          <button onClick={onGoLive} className="bg-red-600 px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1">
            <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" /> LIVE
          </button>
          <Bell className="w-6 h-6" />
        </div>
      </div>

      {/* Video Feed (Simulated) */}
      <div className="h-full snap-y snap-mandatory overflow-y-auto hide-scrollbar">
        {FEED_VIDEOS.map((video) => (
          <div key={video.id} className="h-full w-full snap-start relative">
            <img src={video.image} alt="video content" className="w-full h-full object-cover" />
            
            {/* Overlay Content */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60 flex flex-col justify-end p-5 pb-24">
              <div className="flex justify-between items-end">
                <div className="flex-1 pr-12">
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="w-10 h-10 rounded-full border-2 border-white overflow-hidden">
                      <img src={video.avatar} alt="avatar" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-1">
                        <span className="font-bold text-sm">{video.name}</span>
                        {video.isVerified && <BadgeCheck className="w-3 h-3 text-blue-400 fill-blue-400" />}
                      </div>
                      <span className="text-xs text-gray-300">{video.user}</span>
                    </div>
                    <button className="bg-pink-500 px-3 py-1 rounded-full text-[10px] font-bold ml-2">Follow</button>
                  </div>
                  <p className="text-sm line-clamp-2 mb-2">{video.caption}</p>
                  <div className="flex items-center space-x-2 text-xs text-gray-300">
                    <Music className="w-3 h-3" />
                    <span>Original Sound - {video.name}</span>
                  </div>
                </div>

                {/* Side Actions */}
                <div className="flex flex-col items-center space-y-5">
                  <div className="flex flex-col items-center">
                    <button className="p-2 bg-black/20 backdrop-blur-md rounded-full mb-1">
                      <Heart className="w-7 h-7 text-white" />
                    </button>
                    <span className="text-[10px] font-bold">{video.likes}</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <button className="p-2 bg-black/20 backdrop-blur-md rounded-full mb-1">
                      <MessageCircle className="w-7 h-7 text-white" />
                    </button>
                    <span className="text-[10px] font-bold">{video.comments}</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <button className="p-2 bg-black/20 backdrop-blur-md rounded-full mb-1">
                      <Share2 className="w-7 h-7 text-white" />
                    </button>
                    <span className="text-[10px] font-bold">{video.shares}</span>
                  </div>
                  <div className="w-10 h-10 rounded-full border-2 border-white/50 overflow-hidden animate-spin-slow">
                    <img src={video.avatar} alt="music disk" className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const SearchScreen = () => {
  const hashtags = ['#trending', '#viral', '#fashion', '#funny', '#dance', '#india', '#vlog'];
  const suggestedUsers = [
    { name: 'Ankit Sharma', handle: '@ankitsharma', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80', isVerified: true },
    { name: 'Priya Singh', handle: '@priya_vlogs', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80', isVerified: false },
  ];

  return (
    <div className="p-5 pt-8">
      <TikiLogo />
      <div className="relative mt-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
        <input 
          type="text" 
          placeholder="Search creators, hashtags..." 
          className="w-full bg-gray-900 border border-gray-800 rounded-2xl py-3.5 pl-11 pr-4 text-sm focus:outline-none focus:border-blue-500 transition-colors"
        />
      </div>

      <div className="flex gap-2 mt-6 overflow-x-auto hide-scrollbar pb-2">
        {hashtags.map(tag => (
          <span key={tag} className="px-4 py-1.5 bg-gray-900 rounded-full text-xs font-medium whitespace-nowrap border border-gray-800">
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold flex items-center gap-2">
            <Flame className="w-4 h-4 text-orange-500" /> Suggested Hashtags
          </h3>
          <ChevronRight className="w-4 h-4 text-gray-500" />
        </div>
        
        <div className="space-y-4">
          {suggestedUsers.map((user, i) => (
            <div key={i} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <div className="flex items-center space-x-1">
                    <span className="font-bold text-sm">{user.name}</span>
                    {user.isVerified && <BadgeCheck className="w-3 h-3 text-blue-400 fill-blue-400" />}
                  </div>
                  <span className="text-xs text-gray-500">{user.handle}</span>
                </div>
              </div>
              <button className="px-4 py-1.5 bg-white text-black rounded-full text-xs font-bold">Follow</button>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <h3 className="font-bold mb-4 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-blue-400" /> Trending Videos
        </h3>
        <div className="grid grid-cols-3 gap-2">
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className="aspect-[3/4] bg-gray-900 rounded-lg overflow-hidden relative">
              <img src={`https://images.unsplash.com/photo-${1500000000000 + (i*1000000)}?auto=format&fit=crop&w=200&q=80`} alt="trending" className="w-full h-full object-cover" />
              <div className="absolute bottom-1 left-1 flex items-center text-[8px] font-bold">
                <Play className="w-2 h-2 mr-1 fill-white" />
                {Math.floor(Math.random() * 100)}k
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const InboxScreen = () => {
  const messages = [
    { id: 1, name: 'Ankit Sharma', text: 'Hey, check out my new video!', time: '2m ago', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80', unread: true },
    { id: 2, name: 'Priya Singh', text: 'Thanks for the follow!', time: '1h ago', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80', unread: false },
    { id: 3, name: 'Tiki Support', text: 'Welcome to Tiki India!', time: '1d ago', avatar: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&w=200&q=80', unread: false },
  ];

  return (
    <div className="p-5 pt-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Inbox</h2>
        <div className="flex space-x-4">
          <PlusSquare className="w-6 h-6" />
          <Send className="w-6 h-6" />
        </div>
      </div>

      <div className="flex space-x-6 mb-8 overflow-x-auto hide-scrollbar">
        <div className="flex flex-col items-center space-y-1">
          <div className="w-14 h-14 rounded-full bg-gray-900 flex items-center justify-center border-2 border-dashed border-gray-700">
            <Plus className="w-6 h-6 text-gray-500" />
          </div>
          <span className="text-[10px] text-gray-500">Your Story</span>
        </div>
        {[1,2,3,4].map(i => (
          <div key={i} className="flex flex-col items-center space-y-1">
            <div className="w-14 h-14 rounded-full p-0.5 bg-gradient-to-tr from-pink-500 to-yellow-500">
              <div className="w-full h-full rounded-full border-2 border-black overflow-hidden">
                <img src={`https://images.unsplash.com/photo-${1510000000000 + (i*1000000)}?auto=format&fit=crop&w=200&q=80`} alt="story" className="w-full h-full object-cover" />
              </div>
            </div>
            <span className="text-[10px] text-gray-500">User {i}</span>
          </div>
        ))}
      </div>

      <div className="space-y-6">
        {messages.map(msg => (
          <div key={msg.id} className="flex items-center space-x-4">
            <div className="relative">
              <img src={msg.avatar} alt={msg.name} className="w-14 h-14 rounded-full object-cover" />
              {msg.unread && <div className="absolute top-0 right-0 w-3.5 h-3.5 bg-pink-500 rounded-full border-2 border-black" />}
            </div>
            <div className="flex-1 border-b border-gray-900 pb-4">
              <div className="flex justify-between items-center mb-1">
                <span className="font-bold text-sm">{msg.name}</span>
                <span className="text-[10px] text-gray-500">{msg.time}</span>
              </div>
              <p className={`text-xs ${msg.unread ? 'text-white font-medium' : 'text-gray-500'} line-clamp-1`}>{msg.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const ProfileScreen = ({ user, onOpenSettings, onOpenWallet, onGoLive }: { user: any, onOpenSettings: () => void, onOpenWallet: () => void, onGoLive: () => void }) => {
  return (
    <div className="min-h-full">
      <div className="flex justify-between items-center p-5 pt-8">
        <button onClick={onOpenWallet} className="p-1 hover:bg-gray-800 rounded-full transition-colors">
          <Wallet className="w-6 h-6 text-yellow-500" />
        </button>
        <TikiLogo />
        <button onClick={onOpenSettings} className="p-1 hover:bg-gray-800 rounded-full transition-colors">
          <Settings className="w-6 h-6 text-gray-300" />
        </button>
      </div>

      <div className="flex flex-col items-center px-6 mt-2">
        <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-tr from-pink-500 to-yellow-500 rounded-full blur opacity-40"></div>
            <div className="w-24 h-24 rounded-full border-2 border-black overflow-hidden relative">
              <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" />
            </div>
        </div>
        
        <div className="flex items-center space-x-1 mt-4">
          <h2 className="text-xl font-bold">{user.name}</h2>
          {user.isVerified && <BadgeCheck className="w-5 h-5 text-blue-500 fill-blue-500" />}
        </div>
        <p className="text-gray-400 text-sm mb-6">{user.handle}</p>

        <div className="flex justify-center space-x-10 mb-8 w-full">
          <div className="text-center">
            <p className="font-black text-xl">2M</p>
            <p className="text-gray-500 text-[10px] uppercase tracking-wider">Followers</p>
          </div>
          <div className="text-center">
            <p className="font-black text-xl">352</p>
            <p className="text-gray-500 text-[10px] uppercase tracking-wider">Following</p>
          </div>
          <div className="text-center">
            <p className="font-black text-xl">1.5M</p>
            <p className="text-gray-500 text-[10px] uppercase tracking-wider">Likes</p>
          </div>
        </div>

        <div className="flex space-x-3 w-full mb-8">
          <button className="flex-1 py-3 bg-[#ff2a5f] rounded-xl font-bold text-sm shadow-lg shadow-pink-500/20 active:scale-95 transition-transform">
            Edit Profile
          </button>
          <button onClick={onGoLive} className="flex-1 py-3 bg-white text-black rounded-xl font-bold text-sm flex items-center justify-center gap-2 active:scale-95 transition-transform">
            <Video className="w-4 h-4" /> Go Live
          </button>
        </div>
      </div>

      <div className="flex border-b border-gray-900 px-4">
        <button className="flex-1 py-3 text-sm font-bold border-b-2 border-white">Reels</button>
        <button className="flex-1 py-3 text-sm font-bold text-gray-500">Liked</button>
        <button className="flex-1 py-3 text-sm font-bold text-gray-500">Saved</button>
      </div>

      <div className="grid grid-cols-3 gap-[2px] mt-[2px] px-1">
        {[1,2,3,4,5,6,7,8,9].map((i) => (
          <div key={i} className="aspect-[3/4] bg-gray-900 relative group overflow-hidden">
            <img 
              src={`https://images.unsplash.com/photo-${1550000000000 + (i*1000000)}?auto=format&fit=crop&w=300&q=80`} 
              alt="thumbnail" className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute bottom-2 left-2 flex items-center text-[10px] font-bold">
              <Play className="w-3 h-3 mr-1 fill-white" />
              {(Math.random() * 50).toFixed(1)}k
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* =========================================
   MODAL SCREENS
========================================= */

const LiveScreen = ({ user, onClose }: { user: any, onClose: () => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 100 }}
      className="absolute inset-0 bg-black z-50 flex flex-col"
    >
      <div className="relative flex-1">
        <img src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80" alt="live stream" className="w-full h-full object-cover" />
        
        {/* Top Controls */}
        <div className="absolute top-8 left-0 w-full px-5 flex justify-between items-start">
          <div className="flex items-center space-x-2 bg-black/30 backdrop-blur-md p-1 pr-3 rounded-full">
            <img src={user.avatar} alt="avatar" className="w-8 h-8 rounded-full border border-white/50" />
            <div>
              <div className="flex items-center space-x-1">
                <span className="text-[10px] font-bold">{user.name}</span>
                <BadgeCheck className="w-3 h-3 text-blue-400 fill-blue-400" />
              </div>
              <span className="text-[8px] text-gray-300">1.2k viewers</span>
            </div>
            <button className="bg-pink-500 px-2 py-0.5 rounded-full text-[8px] font-bold ml-1">Follow</button>
          </div>

          <div className="flex items-center space-x-2">
            <div className="bg-red-600 px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1">
              <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" /> LIVE
            </div>
            <button onClick={onClose} className="p-1 bg-black/30 backdrop-blur-md rounded-full">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Comments & Gifts */}
        <div className="absolute bottom-24 left-0 w-full px-5 flex flex-col justify-end pointer-events-none">
          <div className="space-y-2 max-h-60 overflow-hidden">
            {LIVE_COMMENTS.map((comment) => (
              <div key={comment.id} className="flex items-center space-x-2 animate-fade-in-up">
                <div className="bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded-2xl flex items-center space-x-2">
                  <span className="text-yellow-400 text-[10px] font-bold">{comment.name}</span>
                  <span className="text-white text-[10px]">{comment.text}</span>
                  {comment.isGift && <span className="text-lg">{comment.icon}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="absolute bottom-8 left-0 w-full px-5 flex items-center space-x-3">
          <div className="flex-1 bg-black/30 backdrop-blur-md rounded-full px-4 py-2.5 flex items-center">
            <input type="text" placeholder="Say something..." className="bg-transparent border-none focus:outline-none text-xs w-full" />
            <Smile className="w-5 h-5 text-gray-300" />
          </div>
          <button className="p-3 bg-black/30 backdrop-blur-md rounded-full">
            <Gift className="w-6 h-6 text-pink-500" />
          </button>
          <button className="p-3 bg-black/30 backdrop-blur-md rounded-full">
            <Heart className="w-6 h-6 text-red-500 fill-red-500" />
          </button>
          <button className="p-3 bg-black/30 backdrop-blur-md rounded-full">
            <Share2 className="w-6 h-6 text-white" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const WalletScreen = ({ balance, onClose }: { balance: number, onClose: () => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 390 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 390 }}
      className="absolute inset-0 bg-black z-50 flex flex-col"
    >
      <div className="p-6 pt-12">
        <div className="flex items-center mb-8">
          <button onClick={onClose} className="p-2 -ml-2">
            <X className="w-6 h-6" />
          </button>
          <h2 className="text-xl font-bold ml-4">My Wallet</h2>
        </div>

        <div className="relative rounded-3xl overflow-hidden mb-8">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 opacity-20"></div>
          <div className="relative p-8 flex flex-col items-center text-center border border-white/10 bg-white/5 backdrop-blur-xl">
            <div className="w-20 h-20 bg-yellow-400/20 rounded-full flex items-center justify-center mb-4">
              <Wallet className="w-10 h-10 text-yellow-500" />
            </div>
            <p className="text-gray-400 text-sm mb-1 uppercase tracking-widest">Total Balance</p>
            <h1 className="text-5xl font-black italic tracking-tighter mb-6">${balance.toFixed(2)}</h1>
            <button className="w-full py-4 bg-white text-black rounded-2xl font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform">
              <Plus className="w-5 h-5" /> Add Funds
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <button className="p-5 bg-gray-900 rounded-2xl flex flex-col items-center space-y-2 border border-gray-800 active:bg-gray-800 transition-colors">
            <ArrowRightLeft className="w-6 h-6 text-blue-400" />
            <span className="text-xs font-bold">Transactions</span>
          </button>
          <button className="p-5 bg-gray-900 rounded-2xl flex flex-col items-center space-y-2 border border-gray-800 active:bg-gray-800 transition-colors">
            <CreditCard className="w-6 h-6 text-pink-400" />
            <span className="text-xs font-bold">Withdrawal</span>
          </button>
        </div>

        <div className="space-y-4">
          <h3 className="font-bold text-sm text-gray-400 uppercase tracking-wider">Popular Top-ups</h3>
          {[
            { amount: 10, price: 99, popular: false },
            { amount: 25, price: 199, popular: true },
            { amount: 50, price: 399, popular: false },
          ].map((pkg, i) => (
            <div key={i} className={`p-4 rounded-2xl flex items-center justify-between border ${pkg.popular ? 'border-pink-500 bg-pink-500/5' : 'border-gray-800 bg-gray-900'}`}>
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-yellow-400/10 rounded-full flex items-center justify-center">
                  <Flame className="w-5 h-5 text-yellow-500" />
                </div>
                <div>
                  <p className="font-bold">${pkg.amount}</p>
                  <p className="text-[10px] text-gray-500">{pkg.amount * 100} Coins</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                {pkg.popular && <span className="text-[8px] font-bold bg-pink-500 px-2 py-0.5 rounded-full uppercase">Popular</span>}
                <button className="px-5 py-2 bg-gray-800 rounded-xl text-xs font-bold">₹ {pkg.price}</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const SettingsScreen = ({ onClose, onOpenWallet }: { onClose: () => void, onOpenWallet: () => void }) => {
  const menuItems = [
    { icon: User, label: 'Account Information', color: 'text-blue-400' },
    { icon: Wallet, label: 'Wallet & Earnings', color: 'text-yellow-400', onClick: onOpenWallet },
    { icon: Bell, label: 'Notifications', color: 'text-pink-400' },
    { icon: History, label: 'Watch History', color: 'text-emerald-400' },
    { icon: CreditCard, label: 'Payment Methods', color: 'text-purple-400' },
    { icon: LogOut, label: 'Logout', color: 'text-red-500', isDanger: true },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 390 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 390 }}
      className="absolute inset-0 bg-black z-50 flex flex-col"
    >
      <div className="p-6 pt-12">
        <div className="flex items-center mb-8">
          <button onClick={onClose} className="p-2 -ml-2">
            <X className="w-6 h-6" />
          </button>
          <h2 className="text-xl font-bold ml-4">Settings</h2>
        </div>

        <div className="space-y-2">
          {menuItems.map((item, i) => (
            <button 
              key={i} 
              onClick={item.onClick}
              className="w-full p-4 bg-gray-900/50 rounded-2xl flex items-center justify-between border border-gray-800/50 active:bg-gray-800 transition-colors"
            >
              <div className="flex items-center space-x-4">
                <div className={`p-2 rounded-xl bg-gray-900 ${item.color}`}>
                  <item.icon className="w-5 h-5" />
                </div>
                <span className={`text-sm font-medium ${item.isDanger ? 'text-red-500' : 'text-gray-200'}`}>{item.label}</span>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-600" />
            </button>
          ))}
        </div>

        <div className="mt-12 p-6 bg-gradient-to-br from-gray-900 to-black rounded-3xl border border-gray-800 flex flex-col items-center text-center">
          <TikiLogo />
          <p className="text-xs text-gray-500 mt-4">Version 4.2.0 (India)</p>
          <p className="text-[10px] text-gray-700 mt-1">© 2026 Tiki India Social. All rights reserved.</p>
        </div>
      </div>
    </motion.div>
  );
};

const UploadScreen = ({ onClose }: { onClose: () => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="absolute inset-0 bg-black z-50 flex flex-col"
    >
      <div className="relative flex-1 flex flex-col">
        {/* Camera Preview (Simulated) */}
        <div className="flex-1 bg-gray-900 relative flex items-center justify-center">
          <Camera className="w-20 h-20 text-gray-800" />
          <div className="absolute inset-0 border-[16px] border-black/20"></div>
          
          <div className="absolute top-12 left-0 w-full px-6 flex justify-between items-center">
            <button onClick={onClose} className="p-2 bg-black/40 backdrop-blur-md rounded-full">
              <X className="w-6 h-6" />
            </button>
            <div className="bg-black/40 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2">
              <Music className="w-4 h-4 text-pink-500" />
              <span className="text-xs font-bold">Add Music</span>
            </div>
            <div className="w-10" />
          </div>

          {/* Side Tools */}
          <div className="absolute right-6 top-32 flex flex-col space-y-6">
            <div className="flex flex-col items-center space-y-1">
              <button className="p-3 bg-black/40 backdrop-blur-md rounded-full"><ArrowRightLeft className="w-6 h-6" /></button>
              <span className="text-[10px] font-bold">Flip</span>
            </div>
            <div className="flex flex-col items-center space-y-1">
              <button className="p-3 bg-black/40 backdrop-blur-md rounded-full"><TrendingUp className="w-6 h-6" /></button>
              <span className="text-[10px] font-bold">Speed</span>
            </div>
            <div className="flex flex-col items-center space-y-1">
              <button className="p-3 bg-black/40 backdrop-blur-md rounded-full"><Smile className="w-6 h-6" /></button>
              <span className="text-[10px] font-bold">Filters</span>
            </div>
          </div>
        </div>

        {/* Bottom Controls */}
        <div className="bg-black p-8 pb-12 flex flex-col items-center">
          <div className="flex items-center justify-center space-x-12 mb-8">
            <div className="flex flex-col items-center space-y-2">
              <div className="w-12 h-12 rounded-xl bg-gray-800 border border-gray-700 flex items-center justify-center overflow-hidden">
                <img src="https://images.unsplash.com/photo-1550000000000?auto=format&fit=crop&w=100&q=80" alt="gallery" className="w-full h-full object-cover opacity-50" />
              </div>
              <span className="text-[10px] font-bold text-gray-400">Upload</span>
            </div>

            <button className="w-20 h-20 rounded-full border-4 border-white p-1 active:scale-90 transition-transform">
              <div className="w-full h-full rounded-full bg-red-600"></div>
            </button>

            <div className="flex flex-col items-center space-y-2">
              <div className="w-12 h-12 rounded-xl bg-gray-800 border border-gray-700 flex items-center justify-center">
                <Smile className="w-6 h-6 text-gray-500" />
              </div>
              <span className="text-[10px] font-bold text-gray-400">Effects</span>
            </div>
          </div>

          <div className="flex space-x-8">
            <span className="text-xs font-bold text-white border-b-2 border-white pb-1">Video</span>
            <span className="text-xs font-bold text-gray-500">Photo</span>
            <span className="text-xs font-bold text-gray-500">Live</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
