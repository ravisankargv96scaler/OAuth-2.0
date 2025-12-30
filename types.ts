import React from 'react';

export enum RoleType {
  User = 'User',
  Client = 'Client',
  AuthServer = 'AuthServer',
  ResourceServer = 'ResourceServer'
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export type TabId = 'problem' | 'roles' | 'flow' | 'tokens' | 'scopes' | 'quiz';

export interface TabDefinition {
  id: TabId;
  label: string;
  icon: React.ReactNode;
}