CREATE TABLE IF NOT EXISTS comments (
  post TEXT NOT NULL,
  id TEXT NOT NULL,
  parent TEXT,
  body TEXT NOT NULL CHECK(length(body) BETWEEN 1 AND 280),
  created INTEGER NOT NULL,
  avatar TEXT,
  PRIMARY KEY(post, id)
);
CREATE INDEX IF NOT EXISTS comments_order ON comments(post, created, id);
CREATE TABLE IF NOT EXISTS likes (
  post TEXT NOT NULL,
  target TEXT NOT NULL,
  visitor TEXT NOT NULL,
  PRIMARY KEY(post, target, visitor)
);
