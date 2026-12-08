import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MessageSquare,
  Heart,
  Flag,
  Send,
  Pin,
  Trash2,
  Plus,
  Lock,
} from 'lucide-react';
import { useEcosystem } from '@/context/EcosystemContext';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SmartImage } from '@/components/ui/SmartImage';
import { Modal } from '@/components/ui/Modal';
import { EmptyState } from '@/components/ui/StateViews';
import { cn } from '@/utils/cn';
import type { CommunityPost } from '@/types';

const POST_CATEGORIES: ('All' | CommunityPost['category'])[] = [
  'All',
  'Announcement',
  'Technical Question',
  'Project Collaboration',
  'Team Formation',
  'Resource Share',
  'Discussion',
];

export const CommunityPage: React.FC = () => {
  const {
    communityPosts,
    currentUser,
    domains,
    addCommunityPost,
    toggleLikePost,
    addCommentToPost,
    reportCommunityPost,
    deleteCommunityPost,
    pushToast,
  } = useEcosystem();

  const [categoryFilter, setCategoryFilter] = useState<'All' | CommunityPost['category']>('All');
  const [domainFilter, setDomainFilter] = useState('All Domains');
  const [composeOpen, setComposeOpen] = useState(false);
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  // Compose modal state
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<CommunityPost['category']>('Discussion');
  const [newDomain, setNewDomain] = useState('All Domains');
  const [newContent, setNewContent] = useState('');
  const [newTags, setNewTags] = useState('');

  const isModerator = currentUser?.role === 'admin' || currentUser?.role === 'superadmin';

  const filteredPosts = communityPosts.filter((p) => {
    if (categoryFilter !== 'All' && p.category !== categoryFilter) return false;
    if (domainFilter !== 'All Domains' && p.domainGroup !== domainFilter) return false;
    return true;
  });

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    if (newTitle.trim().length < 5 || newContent.trim().length < 15) {
      pushToast('Please complete title & body', 'Write a meaningful title and description.', 'error');
      return;
    }

    addCommunityPost({
      authorId: currentUser.id,
      authorName: currentUser.fullName,
      authorRole: currentUser.designation,
      authorAvatar: currentUser.avatar,
      category: newCategory,
      domainGroup: newDomain,
      title: newTitle.trim(),
      content: newContent.trim(),
      tags: newTags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
    });

    setNewTitle('');
    setNewContent('');
    setNewTags('');
    setComposeOpen(false);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <Badge tone="cyan" className="mb-3">
            Authenticated Member Discussions
          </Badge>
          <h1 className="font-heading text-4xl font-bold text-slate-900 dark:text-white">
            Community & Collaboration Hub
          </h1>
          <p className="mt-2 max-w-2xl text-base text-slate-600 dark:text-slate-400">
            Ask technical questions, form hackathon squads, and share domain resources. Posting and
            replying require an authenticated member session (no anonymous messaging).
          </p>
        </div>

        {currentUser ? (
          <Button variant="primary" onClick={() => setComposeOpen(true)}>
            <Plus className="h-4 w-4" />
            New Discussion
          </Button>
        ) : (
          <Link to="/login">
            <Button variant="outline">
              <Lock className="h-4 w-4" />
              Sign In to Post
            </Button>
          </Link>
        )}
      </div>

      {/* Filters */}
      <div className="mb-8 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white/70 p-4 dark:border-white/10 dark:bg-navy-900/60">
        <div className="flex flex-wrap gap-1.5">
          {POST_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={cn(
                'rounded-full border px-3 py-1 text-xs font-medium transition',
                categoryFilter === cat
                  ? 'border-electric-500 bg-electric-500/15 text-electric-600 dark:text-neon-400'
                  : 'border-slate-200 text-slate-600 dark:border-white/10 dark:text-slate-400'
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 border-t border-slate-200 pt-3 dark:border-white/10">
          <label
            htmlFor="domain-group-filter"
            className="text-xs font-semibold text-slate-500 dark:text-slate-400"
          >
            Domain Group:
          </label>
          <select
            id="domain-group-filter"
            value={domainFilter}
            onChange={(e) => setDomainFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-800 dark:border-white/10 dark:bg-navy-950 dark:text-white"
          >
            <option value="All Domains">All Domains</option>
            {domains.map((d) => (
              <option key={d.id} value={d.name}>
                {d.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Feed */}
      {filteredPosts.length === 0 ? (
        <EmptyState
          title="No discussions in this filter"
          description="Try selecting All Domains or start a new technical conversation."
          actionLabel="Reset Filters"
          onAction={() => {
            setCategoryFilter('All');
            setDomainFilter('All Domains');
          }}
        />
      ) : (
        <div className="space-y-5">
          {filteredPosts.map((post) => (
            <article key={post.id} className="glass-card p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <SmartImage
                    src={post.authorAvatar}
                    alt={post.authorName}
                    fallbackLabel={post.authorName}
                    className="h-11 w-11 rounded-full"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-heading text-sm font-bold text-slate-900 dark:text-white">
                        {post.authorName}
                      </span>
                      {post.pinned && <Pin className="h-3.5 w-3.5 text-amber-400" />}
                      {post.reported && <Badge tone="rose">Reported for Review</Badge>}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {post.authorRole} · {post.domainGroup}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Badge tone="blue">{post.category}</Badge>
                  {isModerator && (
                    <button
                      type="button"
                      onClick={() => deleteCommunityPost(post.id)}
                      title="Remove post (Moderator)"
                      className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-500/10"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>

              <h2 className="mt-4 font-heading text-lg font-bold text-slate-900 dark:text-white">
                {post.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {post.content}
              </p>

              {post.tags.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:bg-white/5 dark:text-slate-400"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Actions */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-3 dark:border-white/10">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => toggleLikePost(post.id)}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition',
                      post.likedByMe
                        ? 'bg-rose-500/15 text-rose-500'
                        : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5'
                    )}
                  >
                    <Heart className="h-3.5 w-3.5" />
                    {post.likes}
                  </button>
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <MessageSquare className="h-3.5 w-3.5" />
                    {post.comments.length} replies
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => reportCommunityPost(post.id, 'Flagged by member for review')}
                  className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-rose-500 dark:text-slate-400"
                >
                  <Flag className="h-3.5 w-3.5" />
                  Report
                </button>
              </div>

              {/* Comments */}
              {post.comments.length > 0 && (
                <div className="mt-4 space-y-2.5 border-l-2 border-electric-500/30 pl-4">
                  {post.comments.map((cmt) => (
                    <div
                      key={cmt.id}
                      className="rounded-xl bg-slate-50 p-3 dark:bg-navy-950/60"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-900 dark:text-white">
                          {cmt.authorName}
                        </span>
                        <span className="text-[11px] text-slate-500 dark:text-slate-400">
                          {cmt.authorRole}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">
                        {cmt.content}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Reply Input (Signed-in users only) */}
              {currentUser && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const text = replyDrafts[post.id] ?? '';
                    if (!text.trim()) return;
                    addCommentToPost(post.id, text);
                    setReplyDrafts((prev) => ({ ...prev, [post.id]: '' }));
                  }}
                  className="mt-4 flex gap-2"
                >
                  <input
                    type="text"
                    value={replyDrafts[post.id] ?? ''}
                    onChange={(e) =>
                      setReplyDrafts((prev) => ({ ...prev, [post.id]: e.target.value }))
                    }
                    placeholder="Write a helpful reply..."
                    aria-label="Reply to discussion"
                    className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 dark:border-white/10 dark:bg-navy-950 dark:text-white"
                  />
                  <Button type="submit" variant="secondary" size="sm">
                    <Send className="h-3.5 w-3.5" />
                  </Button>
                </form>
              )}
            </article>
          ))}
        </div>
      )}

      {/* New Discussion Modal */}
      <Modal
        isOpen={composeOpen}
        onClose={() => setComposeOpen(false)}
        title="Start a Community Discussion"
        subtitle={`Posting as ${currentUser?.fullName ?? ''}`}
      >
        <form onSubmit={handleCreatePost} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
              Title
            </label>
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              required
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                Category
              </label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as CommunityPost['category'])}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
              >
                {POST_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                Domain Group
              </label>
              <select
                value={newDomain}
                onChange={(e) => setNewDomain(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
              >
                <option value="All Domains">All Domains</option>
                {domains.map((d) => (
                  <option key={d.id} value={d.name}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
              Message
            </label>
            <textarea
              rows={4}
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              required
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
              Tags (comma separated)
            </label>
            <input
              type="text"
              value={newTags}
              onChange={(e) => setNewTags(e.target.value)}
              placeholder="RAG, Hackathon, React"
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setComposeOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Publish Discussion
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
