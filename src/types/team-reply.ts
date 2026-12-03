import type { AvailabilityStatus } from "./availability";

/** Shape returned by the `get_team_reply_view` RPC (the team's "reageerlink"). */
export interface ReplyPlayer {
  id: string;
  name: string;
}

export interface ReplyResponse {
  player_id: string;
  status: AvailabilityStatus;
}

export interface ReplyMatch {
  id: string;
  opponent: string;
  match_date: string;
  home_away: "home" | "away";
  location: string | null;
  gathering_time: string | null;
  responses: ReplyResponse[];
}

export interface TeamReplyData {
  found: boolean;
  team_name?: string;
  club_name?: string | null;
  invite_code?: string;
  players?: ReplyPlayer[];
  matches?: ReplyMatch[];
}
