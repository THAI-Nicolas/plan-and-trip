-- Schéma initial de plan&trip

-- Comptes

CREATE TABLE users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text,
  password_hash text,
  display_name text NOT NULL,
  bio text,
  favorite_destinations text,
  preferred_transport text CHECK (preferred_transport IN ('plane', 'train', 'bus', 'ferry', 'taxi', 'car', 'other')),
  travel_style text,
  avatar_filename text,
  plan text NOT NULL DEFAULT 'free' CHECK (plan IN ('free', 'pro')),
  plan_period text CHECK (plan_period IN ('monthly', 'yearly')),
  plan_since timestamptz,
  session_version integer NOT NULL DEFAULT 1,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  deleted_at timestamptz,

  CONSTRAINT users_plan_details CHECK (
    (plan = 'free' AND plan_period IS NULL AND plan_since IS NULL)
    OR (plan = 'pro' AND plan_period IS NOT NULL AND plan_since IS NOT NULL)
  ),
  -- Un compte supprimé est anonymisé 
  CONSTRAINT users_active_or_anonymized CHECK (
    (deleted_at IS NULL AND email IS NOT NULL AND password_hash IS NOT NULL)
    OR (deleted_at IS NOT NULL AND num_nonnulls(
      email, password_hash, bio, favorite_destinations, preferred_transport, travel_style, avatar_filename
    ) = 0)
  )
);

CREATE UNIQUE INDEX users_email_unique ON users (lower(email));

-- Voyages

CREATE TABLE trips (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  cover text NOT NULL DEFAULT 'default',
  source_trip_id uuid REFERENCES trips (id) ON DELETE SET NULL,
  version integer NOT NULL DEFAULT 1,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),

  CONSTRAINT trips_not_own_source CHECK (source_trip_id <> id)
);

CREATE INDEX trips_source_trip_id ON trips (source_trip_id);

-- Itinéraire

CREATE TABLE steps (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  trip_id uuid NOT NULL REFERENCES trips (id) ON DELETE CASCADE,
  position integer NOT NULL CHECK (position > 0),
  place_name text NOT NULL,
  country text,
  latitude double precision NOT NULL CHECK (latitude BETWEEN -90 AND 90),
  longitude double precision NOT NULL CHECK (longitude BETWEEN -180 AND 180),
  timezone text NOT NULL,
  arrival_at timestamptz,
  departure_at timestamptz,
  notes text,
  version integer NOT NULL DEFAULT 1,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),

  UNIQUE (trip_id, id),
  CONSTRAINT steps_position_unique UNIQUE (trip_id, position) DEFERRABLE INITIALLY DEFERRED,
  CONSTRAINT steps_dates_order CHECK (departure_at > arrival_at)
);

CREATE TABLE transports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  trip_id uuid NOT NULL,
  from_step_id uuid NOT NULL,
  to_step_id uuid,
  type text NOT NULL CHECK (type IN ('plane', 'train', 'bus', 'ferry', 'taxi', 'car', 'other')),
  departure_at timestamptz,
  arrival_at timestamptz,
  reference text,
  notes text,
  version integer NOT NULL DEFAULT 1,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),

  UNIQUE (trip_id, id),
  FOREIGN KEY (trip_id, from_step_id) REFERENCES steps (trip_id, id) ON DELETE CASCADE,
  FOREIGN KEY (trip_id, to_step_id) REFERENCES steps (trip_id, id) ON DELETE CASCADE,
  CONSTRAINT transports_different_steps CHECK (to_step_id <> from_step_id),
  CONSTRAINT transports_dates_order CHECK (arrival_at > departure_at)
);

CREATE INDEX transports_from_step ON transports (trip_id, from_step_id);
CREATE INDEX transports_to_step ON transports (trip_id, to_step_id);

CREATE TABLE activities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  trip_id uuid NOT NULL,
  step_id uuid NOT NULL,
  name text NOT NULL,
  category text NOT NULL CHECK (category IN ('culture', 'adventure', 'relaxation')),
  starts_at timestamptz,
  ends_at timestamptz,
  address text,
  notes text,
  version integer NOT NULL DEFAULT 1,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),

  UNIQUE (trip_id, id),
  FOREIGN KEY (trip_id, step_id) REFERENCES steps (trip_id, id) ON DELETE CASCADE,
  CONSTRAINT activities_dates_order CHECK (ends_at > starts_at)
);

CREATE INDEX activities_step ON activities (trip_id, step_id);

-- Membres et invitations

CREATE TABLE trip_members (
  trip_id uuid NOT NULL REFERENCES trips (id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES users (id),
  role text NOT NULL CHECK (role IN ('owner', 'editor', 'viewer')),
  joined_at timestamptz NOT NULL DEFAULT now(),
  budget_limit_cents integer CHECK (budget_limit_cents >= 0),
  share_position boolean NOT NULL DEFAULT false,
  last_latitude double precision CHECK (last_latitude BETWEEN -90 AND 90),
  last_longitude double precision CHECK (last_longitude BETWEEN -180 AND 180),
  last_position_at timestamptz,
  travel_status text NOT NULL DEFAULT 'none' CHECK (travel_status IN ('none', 'on_the_way', 'arrived')),
  target_step_id uuid,
  status_updated_at timestamptz,

  PRIMARY KEY (trip_id, user_id),
  FOREIGN KEY (trip_id, target_step_id) REFERENCES steps (trip_id, id),
  CONSTRAINT trip_members_position_complete CHECK (
    num_nonnulls(last_latitude, last_longitude, last_position_at) IN (0, 3)
  ),
  CONSTRAINT trip_members_position_consent CHECK (share_position OR last_position_at IS NULL),
  CONSTRAINT trip_members_status_target CHECK ((travel_status = 'none') = (target_step_id IS NULL))
);

CREATE UNIQUE INDEX trip_members_one_owner ON trip_members (trip_id) WHERE role = 'owner';
CREATE INDEX trip_members_user_id ON trip_members (user_id);

CREATE TABLE trip_invitations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  trip_id uuid NOT NULL REFERENCES trips (id) ON DELETE CASCADE,
  created_by uuid NOT NULL REFERENCES users (id),
  code text NOT NULL UNIQUE CHECK (length(code) = 8),
  role text NOT NULL CHECK (role IN ('editor', 'viewer')),
  expires_at timestamptz NOT NULL DEFAULT now() + interval '7 days',
  revoked_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),

  CONSTRAINT trip_invitations_dates_order CHECK (expires_at > created_at)
);

CREATE INDEX trip_invitations_trip_id ON trip_invitations (trip_id);

-- Budget personnel

CREATE TABLE expenses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  trip_id uuid NOT NULL,
  user_id uuid NOT NULL,
  label text NOT NULL,
  amount_cents integer NOT NULL CHECK (amount_cents >= 0),
  currency text NOT NULL DEFAULT 'EUR' CHECK (currency = 'EUR'),
  category text NOT NULL CHECK (
    category IN ('transport', 'visa', 'insurance', 'equipment', 'accommodation', 'food', 'activity')
  ),
  subcategory text,
  is_checked boolean NOT NULL DEFAULT false,
  booking_reference text,
  address text,
  notes text,
  spent_on date,
  step_id uuid,
  transport_id uuid,
  activity_id uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),

  FOREIGN KEY (trip_id, user_id) REFERENCES trip_members (trip_id, user_id) ON DELETE CASCADE,
  FOREIGN KEY (trip_id, step_id) REFERENCES steps (trip_id, id) ON DELETE SET NULL (step_id),
  FOREIGN KEY (trip_id, transport_id) REFERENCES transports (trip_id, id) ON DELETE SET NULL (transport_id),
  FOREIGN KEY (trip_id, activity_id) REFERENCES activities (trip_id, id) ON DELETE SET NULL (activity_id),
  CONSTRAINT expenses_single_link CHECK (num_nonnulls(step_id, transport_id, activity_id) <= 1),
  CONSTRAINT expenses_subcategory CHECK (
    subcategory IS NULL
    OR (category = 'transport' AND subcategory IN ('plane', 'train', 'bus', 'ferry', 'taxi', 'car', 'other'))
    OR (category = 'equipment' AND subcategory IN ('purchase', 'packing', 'rental'))
    OR (category = 'activity' AND subcategory IN ('tour', 'museum', 'attraction'))
  )
);

CREATE INDEX expenses_member ON expenses (trip_id, user_id);

-- Dépenses partagées

CREATE TABLE shared_expenses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  trip_id uuid NOT NULL REFERENCES trips (id) ON DELETE CASCADE,
  paid_by uuid NOT NULL REFERENCES users (id),
  label text NOT NULL,
  amount_cents integer NOT NULL CHECK (amount_cents > 0),
  currency text NOT NULL DEFAULT 'EUR' CHECK (currency = 'EUR'),
  category text NOT NULL CHECK (
    category IN ('transport', 'visa', 'insurance', 'equipment', 'accommodation', 'food', 'activity')
  ),
  spent_on date,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX shared_expenses_trip_id ON shared_expenses (trip_id);

-- La somme des parts est vérifiée par l'API, qui écrit tout dans une transaction
CREATE TABLE shared_expense_shares (
  shared_expense_id uuid NOT NULL REFERENCES shared_expenses (id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES users (id),
  amount_cents integer NOT NULL CHECK (amount_cents >= 0),

  PRIMARY KEY (shared_expense_id, user_id)
);

CREATE INDEX shared_expense_shares_user_id ON shared_expense_shares (user_id);

-- Notes et messages

CREATE TABLE todos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  trip_id uuid NOT NULL REFERENCES trips (id) ON DELETE CASCADE,
  author_id uuid NOT NULL REFERENCES users (id),
  content text NOT NULL,
  visibility text NOT NULL DEFAULT 'private' CHECK (visibility IN ('private', 'shared')),
  done_by uuid REFERENCES users (id),
  done_at timestamptz,
  version integer NOT NULL DEFAULT 1,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),

  CONSTRAINT todos_done_complete CHECK ((done_by IS NULL) = (done_at IS NULL))
);

CREATE INDEX todos_trip_id ON todos (trip_id);

CREATE TABLE messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  trip_id uuid NOT NULL REFERENCES trips (id) ON DELETE CASCADE,
  author_id uuid NOT NULL REFERENCES users (id),
  content text NOT NULL,
  sent_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX messages_trip_sent_at ON messages (trip_id, sent_at);
