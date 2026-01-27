
import { StarIcon } from '@heroicons/react/20/solid'
import classNames from '../utils/classNames';

interface Props {
    rating: number
}
const Rating = ({rating}: Props) => {
    return (
        <div className='flex'>
            {[0, 1, 2, 3, 4].map((i) => (
                                <StarIcon
                                  key={i}
                                  aria-hidden="true"
                                  className={classNames(
                                    rating ?? 0 > i ? 'text-yellow-400' : 'text-gray-300',
                                    'size-5 shrink-0',
                                  )}
                                />
                              ))}
        </div>
    );
};

export default Rating;