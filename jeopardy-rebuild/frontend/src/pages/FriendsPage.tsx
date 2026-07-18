import { useState, useEffect } from 'react';
import { friendApi } from '../api';
import LoadingSpinner from '../components/common/LoadingSpinner';
import type { Friend, Friendship } from '../types';

export default function FriendsPage() {
  const [friends, setFriends] = useState<Friend[]>([]);
  const [pendingRequests, setPendingRequests] = useState<Friendship[]>([]);
  const [sentRequests, setSentRequests] = useState<Friendship[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [newFriendEmail, setNewFriendEmail] = useState('');
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [friendsRes, pendingRes, sentRes] = await Promise.all([
        friendApi.getFriends(),
        friendApi.getPendingRequests(),
        friendApi.getSentRequests(),
      ]);
      setFriends(friendsRes.data.data || []);
      setPendingRequests(pendingRes.data.data || []);
      setSentRequests(sentRes.data.data || []);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to load friends');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFriendEmail.trim()) return;

    try {
      setIsSending(true);
      setError('');
      await friendApi.sendRequest(newFriendEmail.trim());
      setNewFriendEmail('');
      loadData();
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to send request');
    } finally {
      setIsSending(false);
    }
  };

  const handleAccept = async (friendshipId: number) => {
    try {
      await friendApi.acceptRequest(friendshipId);
      loadData();
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to accept request');
    }
  };

  const handleReject = async (friendshipId: number) => {
    try {
      await friendApi.rejectRequest(friendshipId);
      loadData();
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to reject request');
    }
  };

  const handleRemove = async (friendshipId: number) => {
    if (!confirm('Remove this friend?')) return;
    try {
      await friendApi.removeFriend(friendshipId);
      loadData();
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to remove friend');
    }
  };

  if (isLoading) {
    return <LoadingSpinner message="Loading friends..." />;
  }

  return (
    <div className="friends-page">
      <h1>Friends</h1>

      {error && <div className="error-message">{error}</div>}

      <section className="add-friend-section">
        <h2>Add Friend</h2>
        <form onSubmit={handleSendRequest} className="add-friend-form">
          <input
            type="email"
            value={newFriendEmail}
            onChange={e => setNewFriendEmail(e.target.value)}
            placeholder="Enter friend's email"
            required
          />
          <button type="submit" className="btn btn-primary" disabled={isSending}>
            {isSending ? 'Sending...' : 'Send Request'}
          </button>
        </form>
      </section>

      {pendingRequests.length > 0 && (
        <section className="requests-section">
          <h2>Pending Requests</h2>
          <div className="requests-list">
            {pendingRequests.map(request => (
              <div key={request.id} className="request-item">
                <div className="request-info">
                  <span className="name">{request.requester?.displayName}</span>
                  <span className="email">{request.requester?.email}</span>
                </div>
                <div className="request-actions">
                  <button
                    onClick={() => handleAccept(request.id)}
                    className="btn btn-primary btn-sm"
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => handleReject(request.id)}
                    className="btn btn-outline btn-sm"
                  >
                    Decline
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {sentRequests.length > 0 && (
        <section className="requests-section">
          <h2>Sent Requests</h2>
          <div className="requests-list">
            {sentRequests.map(request => (
              <div key={request.id} className="request-item pending">
                <div className="request-info">
                  <span className="name">{request.addressee?.displayName}</span>
                  <span className="email">{request.addressee?.email}</span>
                </div>
                <span className="status-badge">Pending</span>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="friends-section">
        <h2>My Friends ({friends.length})</h2>
        {friends.length === 0 ? (
          <p className="empty-state">You haven't added any friends yet.</p>
        ) : (
          <div className="friends-list">
            {friends.map(({ friendshipId, friend }) => (
              <div key={friendshipId} className="friend-item">
                <div className="friend-info">
                  <span className="name">{friend.displayName}</span>
                  <span className="email">{friend.email}</span>
                </div>
                <button
                  onClick={() => handleRemove(friendshipId)}
                  className="btn btn-outline btn-sm"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
