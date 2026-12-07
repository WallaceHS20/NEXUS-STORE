import { IProductReview, ProductReviewKeys } from "@/interfaces/products";

interface ProductReviewsProps {
  rating: number;
  reviews: IProductReview[];
}

function StarRating({ rating }: { rating: number }) {
  const rounded = Math.round(rating);

  return (
    <div
      className="flex items-center gap-0.5"
      aria-label={`Nota ${rating} de 5`}
    >
      {Array.from({ length: 5 }).map((_, idx) => (
        <span
          key={idx}
          className={idx < rounded ? "text-warning" : "text-border"}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export function ProductReviews({ rating, reviews }: ProductReviewsProps) {
  return (
    <section className="mt-16 border-t border-border pt-12">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            Avaliações de clientes
          </h2>
          <p className="mt-1 text-sm text-muted">
            Opiniões verificadas de quem já comprou este produto
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-border bg-surface px-4 py-2.5">
          <span className="font-mono text-2xl font-bold text-foreground">
            {rating.toFixed(1)}
          </span>
          <div>
            <StarRating rating={rating} />
            <span className="block text-xs text-muted">
              Baseado em {reviews.length}{" "}
              {reviews.length === 1 ? "avaliação" : "avaliações"}
            </span>
          </div>
        </div>
      </div>

      {reviews.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-border bg-surface p-8 text-center text-sm text-muted">
          Este produto ainda não possui avaliações.
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, index) => {
            const reviewerName = review[ProductReviewKeys.REVIEWER_NAME];
            const formattedDate = new Date(
              review[ProductReviewKeys.DATE],
            ).toLocaleDateString("pt-BR", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            });

            return (
              <article
                key={`${review[ProductReviewKeys.REVIEWER_EMAIL]}-${index}`}
                className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-primary/30"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <StarRating rating={review[ProductReviewKeys.RATING]} />
                    <span className="text-xs text-muted">{formattedDate}</span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-foreground">
                    “{review[ProductReviewKeys.COMMENT]}”
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-3 border-t border-border pt-3.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary">
                    {reviewerName.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-foreground">
                      {reviewerName}
                    </p>
                    <p className="truncate text-[11px] text-muted">
                      Compra verificada
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
