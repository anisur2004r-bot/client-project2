/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Worksheet {
  id: string;
  name: string;
  category: string;
  ageRange: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  description: string;
  pagesCount: number;
}

export interface Review {
  id: string;
  author: string;
  role: "Parent" | "Preschool Teacher" | "Homeschooling Mom";
  rating: number;
  content: string;
  verifiedPurchase: boolean;
  avatarColor: string;
  childAge: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
