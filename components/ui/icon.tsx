import Image, { type ImageProps } from 'next/image';

import { assets } from '@/lib/assets';
import { cn } from '@/lib/utils';

export type IconName = keyof typeof assets.logo;

type IconProps = Omit<ImageProps, 'src' | 'alt' | 'width' | 'height'> & {
    name: IconName;
    size?: number;
    alt?: string;
};

function Icon({ name, size = 24, alt = name, className, ...props }: IconProps) {
    return (
        <Image
            data-slot="icon"
            src={assets.logo[name]}
            alt={alt}
            width={size}
            height={size}
            className={cn('shrink-0 object-contain', className)}
            {...props}
        />
    );
}

export { Icon };
