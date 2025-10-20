import type { Match } from "./Match";
import type { User } from "./User";

export interface ChatMessage {
  id: number;
  match: Match;
  sender: User;
  content: string;
  timestamp: string;
}