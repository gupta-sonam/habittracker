
import React from 'react';

export const COLORS = {
  health: '#58CC02', // Duo Green
  skincare: '#CE82FF', // Purple
  haircare: '#FF9600', // Orange
  learning: '#1CB0F6', // Blue
  fitness: '#FF4B4B', // Red
};

export const INITIAL_CATEGORIES = [
  { id: 'cat-1', name: 'Health', icon: '🍎', color: COLORS.health },
  { id: 'cat-2', name: 'Skin Care', icon: '✨', color: COLORS.skincare },
  { id: 'cat-3', name: 'Hair Care', icon: '💇', color: COLORS.haircare },
  { id: 'cat-4', name: 'Fitness', icon: '💪', color: COLORS.fitness },
];

export const INITIAL_TRACKERS = [
  {
    id: 'track-1',
    categoryId: 'cat-1',
    name: 'Morning Diet',
    icon: '🥣',
    color: COLORS.health,
    streak: 5,
    lastCompleted: new Date().toISOString().split('T')[0],
    history: []
  },
  {
    id: 'track-2',
    categoryId: 'cat-1',
    name: 'Vitamins',
    icon: '💊',
    color: COLORS.health,
    streak: 12,
    lastCompleted: null,
    history: []
  },
  {
    id: 'track-3',
    categoryId: 'cat-4',
    name: '30m Run',
    icon: '🏃',
    color: COLORS.fitness,
    streak: 0,
    lastCompleted: null,
    history: []
  }
];
