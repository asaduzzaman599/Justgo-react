import React, { useMemo } from 'react';
import type { Review } from '../../types/product';
import { StarIcon } from '@heroicons/react/20/solid'

interface Props {
    review: Review
    reviewIdx: number
}

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ')
}
const ProductReviewCard = ({review, reviewIdx}: Props) => {
    
    const reviewDate = useMemo(
  () => new Date(review.date).toDateString(),
  [review.date]
)
return (
        <div key={review.reviewerEmail} className="flex space-x-4 text-sm w-full text-gray-500 ">
                              <div className="flex-none py-10">
                                <img alt="" src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_640.png" className="size-10 rounded-full bg-gray-100" />
                              </div>
                              <div className={classNames(reviewIdx === 0 ? '' : 'border-t border-gray-200', 'py-10 text-left w-full')}>
                                <h3 className="font-medium text-gray-900">{review.reviewerName}</h3>
                                <p>
                                  <time dateTime={review.date}>{reviewDate}</time>
                                </p>
        
                                <div className="mt-4 flex items-center">
                                  {[0, 1, 2, 3, 4].map((rating) => (
                                    <StarIcon
                                      key={rating}
                                      aria-hidden="true"
                                      className={classNames(
                                        review.rating > rating ? 'text-yellow-400' : 'text-gray-300',
                                        'size-5 shrink-0',
                                      )}
                                    />
                                  ))}
                                </div>
                                <p className="sr-only">{review.rating} out of 5 stars</p>
        
                                <div
                                  dangerouslySetInnerHTML={{ __html: review.comment }}
                                  className="mt-4 text-sm/6 text-gray-500"
                                />
                              </div>
                            </div>
    );
};

export default ProductReviewCard;