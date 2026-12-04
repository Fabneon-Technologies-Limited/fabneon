export interface ReviewStats {
  reviewCount: number
  verifiedCount: number
  avgRating: number | null
}

/**
 * Compute consistent review counts and average rating from approved review records.
 * Only averages valid numeric ratings (1..5); never substitutes 5 for missing ratings.
 */
export function computeReviewStats(reviews: any[]): ReviewStats {
  const reviewCount = reviews.length
  const verifiedCount = reviews.filter((r) => Boolean(r.verified_purchase)).length
  const validRatings = reviews
    .map((r) => (r.rating === null || r.rating === undefined || r.rating === '' ? NaN : Number(r.rating)))
    .filter((n) => !Number.isNaN(n) && n >= 1 && n <= 5)

  const avgRating =
    validRatings.length > 0
      ? Number((validRatings.reduce((acc, n) => acc + n, 0) / validRatings.length).toFixed(1))
      : null

  return { reviewCount, verifiedCount, avgRating }
}

/**
 * Validates and normalizes an optional testimonial rating.
 * Preserves null/undefined/empty as null (unrated testimonial), and rejects out-of-range values.
 */
export function normalizeTestimonialRating(raw: unknown): number | null {
  if (raw === null || raw === undefined || raw === '') {
    return null
  }
  const n = Number(raw)
  if (!Number.isInteger(n) || n < 1 || n > 5) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      message: 'Rating must be an integer between 1 and 5, or left unrated.',
    })
  }
  return n
}
