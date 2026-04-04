-- Events table indexes
CREATE INDEX idx_events_created_by ON events(created_by);
CREATE INDEX idx_events_visibility ON events(visibility);
CREATE INDEX idx_events_start_time ON events(start_time);
CREATE INDEX idx_events_visibility_start_time ON events(visibility, start_time);