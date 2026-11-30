import React, { useState, useEffect } from 'react';
import {
  Star,
  MessageSquare,
  Send,
  Edit2,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Info
} from 'lucide-react';
import { Review, RecipeRatingSummary } from '../types/recipe.js';
import {
  fetchRecipeReviews,
  submitRecipeReview,
  updateRecipeReview,
  deleteRecipeReview
} from '../services/api.js';
import { getDeviceId, getUserName, setUserName } from '../services/deviceUser.js';
import { useLanguage } from '../i18n/LanguageContext.js';

interface RecipeReviewsSectionProps {
  recipeId: string;
  recipeName: string;
  onRatingUpdated?: (summary: RecipeRatingSummary) => void;
}

export const RecipeReviewsSection: React.FC<RecipeReviewsSectionProps> = ({
  recipeId,
  recipeName,
  onRatingUpdated
}) => {
  const { t } = useLanguage();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [summary, setSummary] = useState<RecipeRatingSummary>({
    recipeId,
    averageRating: 0,
    totalRatings: 0,
    reviewCount: 0,
    bayesianScore: 0
  });
  const [userReview, setUserReview] = useState<Review | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Form State
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [comment, setComment] = useState<string>('');
  const [reviewerName, setReviewerName] = useState<string>(getUserName());
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Editing State
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editRating, setEditRating] = useState<number>(5);
  const [editComment, setEditComment] = useState<string>('');

  const deviceId = getDeviceId();

  const loadReviews = async () => {
    setIsLoading(true);
    try {
      const data = await fetchRecipeReviews(recipeId, deviceId);
      if (data.success) {
        setReviews(data.reviews);
        setSummary(data.summary);
        setUserReview(data.userReview);
        if (data.userReview) {
          setEditRating(data.userReview.rating);
          setEditComment(data.userReview.comment);
        }
        if (onRatingUpdated) {
          onRatingUpdated(data.summary);
        }
      }
    } catch (err: any) {
      console.warn('Could not load reviews:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadReviews();
  }, [recipeId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (rating < 1 || rating > 5) {
      setErrorMsg(t('ratingRequiredError'));
      return;
    }
    if (!comment.trim() || comment.trim().length < 3) {
      setErrorMsg(t('commentLengthError'));
      return;
    }

    setIsSubmitting(true);
    try {
      setUserName(reviewerName);
      const res = await submitRecipeReview({
        recipeId,
        recipeName,
        userId: deviceId,
        userName: reviewerName.trim() || t('anonymousHomeCook'),
        rating,
        comment: comment.trim()
      });

      if (res.success) {
        setSuccessMsg(t('reviewSuccessMessage'));
        setComment('');
        await loadReviews();
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Failed to submit review.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdate = async () => {
    if (!userReview) return;
    setErrorMsg(null);
    setSuccessMsg(null);

    if (editRating < 1 || editRating > 5) {
      setErrorMsg(t('ratingRequiredError'));
      return;
    }
    if (!editComment.trim() || editComment.trim().length < 3) {
      setErrorMsg(t('commentLengthError'));
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await updateRecipeReview(userReview.id, {
        userId: deviceId,
        rating: editRating,
        comment: editComment.trim()
      });

      if (res.success) {
        setSuccessMsg('Your review has been updated!');
        setIsEditing(false);
        await loadReviews();
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Failed to update review.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!userReview) return;
    if (!window.confirm('Are you sure you want to delete your review?')) return;

    setIsSubmitting(true);
    try {
      const res = await deleteRecipeReview(userReview.id, deviceId);
      if (res.success) {
        setSuccessMsg('Your review was deleted.');
        setUserReview(null);
        setIsEditing(false);
        await loadReviews();
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Failed to delete review.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatDate = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
    } catch {
      return 'Recently';
    }
  };

  return (
    <div className="space-y-4 pt-3 border-t border-forest/10">
      {/* Header & Rating Breakdown Summary */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <MessageSquare className="w-4 h-4 text-forest" />
          <h3 className="font-extrabold text-sm sm:text-base text-ink">
            {t('ratingsAndReviewsTitle')}
          </h3>
        </div>

        {summary.totalRatings > 0 ? (
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold">
            <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
            <span>{summary.averageRating}</span>
            <span className="text-[10px] text-amber-700 font-semibold">
              ({summary.totalRatings})
            </span>
          </div>
        ) : (
          <span className="text-[11px] font-semibold text-ink-muted">{t('noReviewsState')}</span>
        )}
      </div>

      {/* Notifications */}
      {errorMsg && (
        <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2 animate-fadeIn">
          <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
          <span>{errorMsg}</span>
        </div>
      )}

      {successMsg && (
        <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Write or Edit Review Section */}
      {userReview ? (
        /* User's existing review */
        <div className="p-3.5 rounded-2xl bg-forest/5 border border-forest/15 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-forest flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-forest" />
              Your Review
            </span>
            <div className="flex items-center gap-1.5">
              {!isEditing ? (
                <>
                  <button
                    onClick={() => setIsEditing(true)}
                    className="p-1 rounded-lg text-ink-muted hover:text-forest hover:bg-forest/10 transition-colors"
                    title="Edit review"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={handleDelete}
                    className="p-1 rounded-lg text-ink-muted hover:text-rose-600 hover:bg-rose-50 transition-colors"
                    title="Delete review"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setIsEditing(false)}
                  className="text-xs font-bold text-ink-muted hover:text-ink"
                >
                  Cancel
                </button>
              )}
            </div>
          </div>

          {!isEditing ? (
            <div className="space-y-1">
              <div className="flex items-center gap-1 text-amber-500">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-3.5 h-3.5 ${
                      star <= userReview.rating ? 'fill-amber-500 text-amber-500' : 'text-cream-300'
                    }`}
                  />
                ))}
              </div>
              <p className="text-xs text-ink leading-relaxed font-medium">"{userReview.comment}"</p>
            </div>
          ) : (
            <div className="space-y-2 pt-1">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setEditRating(star)}
                    className="p-1 text-amber-500 hover:scale-110 transition-transform"
                  >
                    <Star
                      className={`w-5 h-5 ${
                        star <= editRating ? 'fill-amber-500 text-amber-500' : 'text-cream-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
              <textarea
                value={editComment}
                onChange={(e) => setEditComment(e.target.value)}
                rows={2}
                className="w-full p-2.5 rounded-xl border border-forest/15 bg-surface text-xs text-ink focus:outline-none focus:border-forest"
              />
              <button
                onClick={handleUpdate}
                disabled={isSubmitting}
                className="px-4 py-2 rounded-full bg-forest text-white text-xs font-bold active:scale-95 disabled:opacity-50"
              >
                {isSubmitting ? 'Saving...' : 'Update Review'}
              </button>
            </div>
          )}
        </div>
      ) : (
        /* New Review Form */
        <form onSubmit={handleSubmit} className="p-3.5 rounded-2xl bg-cream-100 border border-forest/10 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-ink">{t('writeReviewTitle')}</span>
            {/* Interactive Stars */}
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => {
                const filled = star <= (hoverRating || rating);
                return (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="p-0.5 transition-transform hover:scale-110 active:scale-95"
                    aria-label={`Rate ${star} stars`}
                  >
                    <Star
                      className={`w-5 h-5 ${
                        filled ? 'fill-amber-500 text-amber-500' : 'text-cream-300'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder={t('yourReviewPlaceholder')}
            rows={2}
            className="w-full p-2.5 rounded-xl border border-forest/15 bg-surface text-xs text-ink placeholder:text-ink-subtle focus:outline-none focus:border-forest"
          />

          <div className="flex items-center justify-between gap-2 pt-1">
            <input
              type="text"
              value={reviewerName}
              onChange={(e) => setReviewerName(e.target.value)}
              placeholder="Your name (optional)"
              className="px-3 py-1.5 rounded-full border border-forest/15 bg-surface text-xs text-ink w-36 focus:outline-none"
            />

            <button
              type="submit"
              disabled={isSubmitting || !comment.trim()}
              className="px-4 py-2 rounded-full bg-forest text-white text-xs font-bold flex items-center gap-1.5 active:scale-95 disabled:opacity-50 hover:bg-forest-light transition-all shadow-xs"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{isSubmitting ? t('submittingReview') : t('submitReviewBtn')}</span>
            </button>
          </div>

          <div className="flex items-start gap-1.5 pt-1 text-[10px] text-ink-subtle leading-tight">
            <Info className="w-3.5 h-3.5 shrink-0 text-forest/70 mt-0.5" />
            <span>{t('localStorageDisclaimer')}</span>
          </div>
        </form>
      )}

      {/* Community Reviews List */}
      <div className="space-y-2.5 pt-1">
        {isLoading ? (
          <div className="py-4 text-center text-xs text-ink-muted">Loading reviews...</div>
        ) : reviews.length === 0 ? (
          <p className="text-xs text-ink-muted text-center py-3 bg-cream-100/60 rounded-xl border border-dashed border-forest/10">
            {t('noReviewsState')}
          </p>
        ) : (
          reviews.map((rev) => (
            <div
              key={rev.id}
              className="p-3 rounded-2xl bg-surface border border-forest/10 space-y-1 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-xs text-ink">{rev.userName}</span>
                  {rev.isDemo ? (
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-cream-200 text-ink-muted border border-forest/10">
                      {t('demoReviewTag')}
                    </span>
                  ) : (
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-300">
                      {t('localUserReviewTag')}
                    </span>
                  )}
                </div>
                <span className="text-[10px] text-ink-subtle">{formatDate(rev.createdAt)}</span>
              </div>

              <div className="flex items-center gap-0.5 text-amber-500">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-3 h-3 ${
                      star <= rev.rating ? 'fill-amber-500 text-amber-500' : 'text-cream-300'
                    }`}
                  />
                ))}
              </div>

              <p className="text-xs text-ink-muted leading-relaxed">{rev.comment}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
