import { Mic2, Headphones, PenTool, Calendar, Search, Users } from 'lucide-react';

export const personas = [
  {
    id: 'rap-mentor',
    name: 'Kabir (Rap Mentor)',
    role: 'Flow & Delivery',
    description: 'Gives rap feedback, bars rating, flow tips.',
    icon: Mic2,
    color: '#FF4500' // Subtle tint
  },
  {
    id: 'producer-pro',
    name: 'Aryan (Music Producer)',
    role: 'Beat & Arrangement',
    description: 'Beat structure, sound selection, arrangement advice.',
    icon: Headphones,
    color: '#00D1FF'
  },
  {
    id: 'lyric-coach',
    name: 'Neha (Lyric Coach)',
    role: 'Writing & Rhymes',
    description: 'Hooks, rhymes, emotional depth.',
    icon: PenTool,
    color: '#FF00FF'
  },
  {
    id: 'event-host',
    name: 'Vikram (Event Organizer)',
    role: 'Stage & Presence',
    description: 'Open mic tips, stage confidence.',
    icon: Calendar,
    color: '#00FF9D'
  },
  {
    id: 'collab-scout',
    name: 'Rohan (Collaboration Scout)',
    role: 'Networking',
    description: 'Suggest collaborators based on vibe.',
    icon: Search,
    color: '#FFD700'
  },
  {
    id: 'community-lead',
    name: 'Priya (Fan Community Manager)',
    role: 'Growth & Fans',
    description: 'Growth strategy and fan engagement.',
    icon: Users,
    color: '#B026FF'
  }
];

