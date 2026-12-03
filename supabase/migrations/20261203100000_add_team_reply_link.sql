-- "Reageerlink": one team-level link the coach drops in the team chat. A player
-- or parent opens it, picks their name and answers availability, without an
-- account. Every team gets a token; nothing is reachable until the coach
-- shares the link, and resetting the token invalidates the old link.

ALTER TABLE public.teams
  ADD COLUMN IF NOT EXISTS reply_token text NOT NULL
  DEFAULT replace(gen_random_uuid()::text, '-', '');

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'teams_reply_token_key') THEN
    ALTER TABLE public.teams ADD CONSTRAINT teams_reply_token_key UNIQUE (reply_token);
  END IF;
END $$;

-- What the reply page shows: active players (names only) and the upcoming
-- matches with who answered what.
CREATE OR REPLACE FUNCTION public.get_team_reply_view(reply_token_input text)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  team_record RECORD;
  players_json jsonb;
  matches_json jsonb;
BEGIN
  IF reply_token_input IS NULL OR length(reply_token_input) < 16 THEN
    RETURN jsonb_build_object('found', false);
  END IF;

  SELECT id, name, club_name, invite_code
  INTO team_record
  FROM public.teams
  WHERE reply_token = reply_token_input;

  IF team_record.id IS NULL THEN
    RETURN jsonb_build_object('found', false);
  END IF;

  SELECT COALESCE(jsonb_agg(jsonb_build_object('id', p.id, 'name', p.name) ORDER BY p.name), '[]'::jsonb)
  INTO players_json
  FROM public.players p
  WHERE p.team_id = team_record.id
    AND p.is_active
    AND p.role <> 'staff';

  SELECT COALESCE(jsonb_agg(to_jsonb(upcoming) ORDER BY upcoming.match_date), '[]'::jsonb)
  INTO matches_json
  FROM (
    SELECT
      m.id,
      m.opponent,
      m.match_date,
      m.home_away,
      m.location,
      m.gathering_time,
      COALESCE((
        SELECT jsonb_agg(jsonb_build_object('player_id', a.player_id, 'status', a.status))
        FROM public.availability a
        JOIN public.players ap ON ap.id = a.player_id
        WHERE a.match_id = m.id
          AND ap.is_active
          AND ap.role <> 'staff'
      ), '[]'::jsonb) AS responses
    FROM public.matches m
    WHERE m.team_id = team_record.id
      AND m.status = 'upcoming'
      AND m.match_date >= now()
    ORDER BY m.match_date
    LIMIT 6
  ) AS upcoming;

  RETURN jsonb_build_object(
    'found', true,
    'team_name', team_record.name,
    'club_name', team_record.club_name,
    'invite_code', team_record.invite_code,
    'players', players_json,
    'matches', matches_json
  );
END;
$$;

-- Saves one answer. The token must match the team of both the player and the
-- match, and the match must still be ahead.
CREATE OR REPLACE FUNCTION public.set_availability_by_reply_token(
  reply_token_input text,
  player_id_input uuid,
  match_id_input uuid,
  status_input text
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  team_id_found uuid;
BEGIN
  IF reply_token_input IS NULL OR length(reply_token_input) < 16 THEN
    RETURN jsonb_build_object('success', false, 'error', 'invalid_link');
  END IF;

  IF status_input NOT IN ('available', 'unavailable', 'maybe') THEN
    RETURN jsonb_build_object('success', false, 'error', 'invalid_status');
  END IF;

  SELECT id INTO team_id_found FROM public.teams WHERE reply_token = reply_token_input;
  IF team_id_found IS NULL THEN
    RETURN jsonb_build_object('success', false, 'error', 'invalid_link');
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM public.players
    WHERE id = player_id_input AND team_id = team_id_found AND is_active AND role <> 'staff'
  ) THEN
    RETURN jsonb_build_object('success', false, 'error', 'unknown_player');
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM public.matches
    WHERE id = match_id_input AND team_id = team_id_found
      AND status = 'upcoming' AND match_date >= now()
  ) THEN
    RETURN jsonb_build_object('success', false, 'error', 'match_closed');
  END IF;

  INSERT INTO public.availability (player_id, match_id, status, responded_at)
  VALUES (player_id_input, match_id_input, status_input::public.availability_status, now())
  ON CONFLICT (player_id, match_id)
  DO UPDATE SET status = EXCLUDED.status, responded_at = EXCLUDED.responded_at;

  RETURN jsonb_build_object('success', true);
END;
$$;

REVOKE ALL ON FUNCTION public.get_team_reply_view(text) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.set_availability_by_reply_token(text, uuid, uuid, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_team_reply_view(text) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.set_availability_by_reply_token(text, uuid, uuid, text) TO anon, authenticated;
