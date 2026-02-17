
import React from 'react';
import { Heart, Users, School, Utensils } from 'lucide-react';
import { ServiceCard, ImpactStory, Sponsor } from './types';

export const LEGACY_TEXT = {
  title: "Mamatshela’s Legacy",
  content: [
    "Mamatshela was more than a name. He was a presence — the kind of person who carried quiet strength and deep compassion for others.",
    "He believed in people. Especially those the world often overlooked.",
    "In his life, he showed kindness not through words alone, but through action. He understood struggle. He saw the elderly who carried decades of sacrifice yet faced their later years alone. He saw children full of potential, yet burdened by circumstances they did not choose.",
    "Mamatshela did not believe that dignity should depend on wealth. He believed every person deserved to be seen, supported, and valued.",
    "After his passing, his absence left a silence that could never truly be filled. But his values did not leave with him. His compassion did not disappear. His belief in people remained.",
    "This organisation was born from that truth. Mamatshela lives on through every meal provided to an elderly person and every child who is given support, safety, and hope.",
    "His legacy is not defined by loss, but by what continues because he lived."
  ]
};

export const SERVICES: ServiceCard[] = [
  {
    title: "Elderly Support",
    description: "Providing companionship, healthcare advocacy, and daily essentials to the elderly in Limpopo who face isolation.",
    icon: <Heart className="w-8 h-8 text-amber-600" />
  },
  {
    title: "Child Welfare",
    description: "Creating safe spaces for vulnerable children, ensuring they have the protection and emotional support they deserve.",
    icon: <Users className="w-8 h-8 text-amber-600" />
  },
  {
    title: "Food Assistance",
    description: "Nutrition programs designed to eliminate hunger in our local communities, honoring Mamatshela's spirit of sharing.",
    icon: <Utensils className="w-8 h-8 text-amber-600" />
  },
  {
    title: "Education Support",
    description: "Equipping the youth with school supplies, tutoring, and mentorship to unlock their inherent potential.",
    icon: <School className="w-8 h-8 text-amber-600" />
  }
];

export const IMPACT_STORIES: ImpactStory[] = [
  {
    imageUrl: "https://picsum.photos/id/1011/800/600",
    title: "Gogo M's New Hope",
    quote: "I no longer feel forgotten in these golden years."
  },
  {
    imageUrl: "https://picsum.photos/id/1012/800/600",
    title: "Bright Futures",
    quote: "With a full stomach and a school bag, I can finally focus on my dreams."
  },
  {
    imageUrl: "https://picsum.photos/id/1015/800/600",
    title: "Community Resilience",
    quote: "The legacy of one man has changed the lives of hundreds."
  }
];

export const SPONSORS: Sponsor[] = [
  { name: "Nashua", logoUrl: "https://via.placeholder.com/150/ffffff/000000?text=Sponsor+1" },
  { name: "Global Giving", logoUrl: "https://via.placeholder.com/150/ffffff/000000?text=Sponsor+2" },
  { name: "Limpopo Dept", logoUrl: "https://via.placeholder.com/150/ffffff/000000?text=Sponsor+3" },
  { name: "Heart Foundation", logoUrl: "https://via.placeholder.com/150/ffffff/000000?text=Sponsor+4" }
];
