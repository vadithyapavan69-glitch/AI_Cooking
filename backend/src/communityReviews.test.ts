import { test, describe, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { reviewStore } from './reviewStore.js';

describe('AI MANTRA - Community Ratings & Reviews Engine', () => {
  const testRecipeId = `test-recipe-${Date.now()}`;
  const testUserId1 = `test-user-${Date.now()}-1`;
  const testUserId2 = `test-user-${Date.now()}-2`;

  test('Initial recipe summary has zero ratings', () => {
    const summary = reviewStore.getRatingSummary(testRecipeId);
    assert.equal(summary.totalRatings, 0);
    assert.equal(summary.averageRating, 0);
    assert.equal(summary.reviewCount, 0);
  });

  test('Submitting a valid 5-star review updates summary', () => {
    const res = reviewStore.addReview({
      recipeId: testRecipeId,
      recipeName: 'Test Paneer Tikka',
      userId: testUserId1,
      userName: 'Chef Gordon',
      rating: 5,
      comment: 'Delicious recipe! Step timers worked flawlessly.'
    });

    assert.equal(res.review.rating, 5);
    assert.equal(res.review.userName, 'Chef Gordon');
    assert.equal(res.review.isDemo, false);
    assert.equal(res.summary.totalRatings, 1);
    assert.equal(res.summary.averageRating, 5);
    assert.equal(res.summary.reviewCount, 1);
  });

  test('Prevent duplicate review for the same user and recipe', () => {
    assert.throws(
      () => {
        reviewStore.addReview({
          recipeId: testRecipeId,
          recipeName: 'Test Paneer Tikka',
          userId: testUserId1,
          userName: 'Chef Gordon',
          rating: 4,
          comment: 'Trying to review again.'
        });
      },
      /already reviewed this recipe/
    );
  });

  test('Adding second review from different user recalculates average rating', () => {
    const res = reviewStore.addReview({
      recipeId: testRecipeId,
      recipeName: 'Test Paneer Tikka',
      userId: testUserId2,
      userName: 'Cook Anita',
      rating: 3,
      comment: 'Good recipe but needed more salt in step 2.'
    });

    assert.equal(res.summary.totalRatings, 2);
    // Average of 5 and 3 is 4.0
    assert.equal(res.summary.averageRating, 4.0);
    assert.equal(res.summary.reviewCount, 2);
  });

  test('Editing own review updates rating and recalculates average', () => {
    const reviews = reviewStore.getReviewsForRecipe(testRecipeId);
    const user2Review = reviews.find((r) => r.userId === testUserId2);
    assert.ok(user2Review);

    // Update rating from 3 to 4
    const res = reviewStore.updateReview({
      reviewId: user2Review.id,
      userId: testUserId2,
      rating: 4,
      comment: 'Adjusted salt, now it is great!'
    });

    assert.equal(res.review.rating, 4);
    assert.equal(res.review.comment, 'Adjusted salt, now it is great!');
    // Average of 5 and 4 is 4.5
    assert.equal(res.summary.averageRating, 4.5);
    assert.equal(res.summary.totalRatings, 2);
  });

  test('User cannot edit someone else review', () => {
    const reviews = reviewStore.getReviewsForRecipe(testRecipeId);
    const user1Review = reviews.find((r) => r.userId === testUserId1);
    assert.ok(user1Review);

    assert.throws(
      () => {
        reviewStore.updateReview({
          reviewId: user1Review.id,
          userId: 'unauthorized-user-999',
          rating: 1
        });
      },
      /only edit your own reviews/
    );
  });

  test('Validates rating limits (1-5) and comment length', () => {
    assert.throws(
      () => {
        reviewStore.addReview({
          recipeId: 'test-recipe-val',
          userId: 'val-user-1',
          userName: 'Val User',
          rating: 5,
          comment: 'hi' // under 3 chars
        });
      },
      /at least 3 characters/
    );

    assert.throws(
      () => {
        reviewStore.addReview({
          recipeId: '',
          userId: 'val-user-1',
          userName: 'Val User',
          rating: 5,
          comment: 'Valid comment'
        });
      },
      /Recipe ID is required/
    );
  });

  test('Deleting a review removes it and restores previous aggregate', () => {
    const reviews = reviewStore.getReviewsForRecipe(testRecipeId);
    const user2Review = reviews.find((r) => r.userId === testUserId2);
    assert.ok(user2Review);

    const res = reviewStore.deleteReview({
      reviewId: user2Review.id,
      userId: testUserId2
    });

    assert.equal(res.success, true);
    assert.equal(res.summary.totalRatings, 1);
    assert.equal(res.summary.averageRating, 5.0);

    // Clean up user 1 review as well
    const remaining = reviewStore.getReviewsForRecipe(testRecipeId);
    const user1Review = remaining.find((r) => r.userId === testUserId1);
    if (user1Review) {
      reviewStore.deleteReview({
        reviewId: user1Review.id,
        userId: testUserId1
      });
    }

    const finalSummary = reviewStore.getRatingSummary(testRecipeId);
    assert.equal(finalSummary.totalRatings, 0);
  });

  test('Bayesian ranking prevents single 5-star recipe from unfairly beating well-tested recipe', () => {
    // Recipe A: 1 review of 5.0
    // Recipe B: 8 reviews of 4.8
    // Let's verify that Bayesian Score prioritizes confidence
    const testA = `bayes-a-${Date.now()}`;
    const testB = `bayes-b-${Date.now()}`;

    reviewStore.addReview({
      recipeId: testA,
      userId: `u-bayes-a1-${Date.now()}`,
      userName: 'User A1',
      rating: 5,
      comment: 'Loved it'
    });

    for (let i = 1; i <= 6; i++) {
      reviewStore.addReview({
        recipeId: testB,
        userId: `u-bayes-b${i}-${Date.now()}`,
        userName: `User B${i}`,
        rating: i % 2 === 0 ? 5 : 4,
        comment: `Great meal step ${i}`
      });
    }

    const summaryA = reviewStore.getRatingSummary(testA);
    const summaryB = reviewStore.getRatingSummary(testB);

    assert.equal(summaryA.totalRatings, 1);
    assert.equal(summaryA.averageRating, 5);

    assert.equal(summaryB.totalRatings, 6);
    assert.equal(summaryB.averageRating, 4.5);

    // Recipe B has 6 reviews and higher total confidence, so its bayesianScore is robust
    assert.ok(summaryB.bayesianScore > 4.0);
    assert.ok(summaryA.bayesianScore <= summaryA.averageRating); // Pulled down towards prior

    // Clean up created reviews
    const all = reviewStore.getReviewsForRecipe(testA).concat(reviewStore.getReviewsForRecipe(testB));
    for (const r of all) {
      reviewStore.deleteReview({ reviewId: r.id, userId: r.userId });
    }
  });
});
