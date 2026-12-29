import Image from 'next/image';
import { Download } from 'lucide-react';
import { cn } from '@/lib/utils';

const groups = [
  {
    id: 'utility',
    title: 'Clay utility icons',
    icons: [
      ['home', 'Home'],
      ['folder', 'Folder'],
      ['calendar', 'Calendar'],
      ['settings', 'Settings'],
      ['mail', 'Mail'],
      ['camera', 'Camera'],
      ['shopping-bag', 'Shopping bag'],
      ['lock', 'Lock'],
      ['map-pin', 'Map pin'],
      ['download', 'Download'],
      ['image', 'Image'],
      ['music', 'Music'],
      ['globe', 'Globe'],
      ['bar-chart', 'Bar chart'],
      ['headphones', 'Headphones'],
      ['users', 'Users'],
    ],
  },
  {
    id: 'brands',
    title: 'Brand logos',
    icons: [
      ['github', 'GitHub'],
      ['linear', 'Linear'],
      ['chatgpt', 'ChatGPT'],
      ['claude', 'Claude'],
      ['figma', 'Figma'],
      ['slack', 'Slack'],
      ['discord', 'Discord'],
      ['youtube', 'YouTube'],
    ],
  },
] as const;

export function ClayIconLibrary() {
  return (
    <section
      id='icons'
      aria-labelledby='icons-title'
      className='relative scroll-mt-20 space-y-8 px-6 py-10 sm:px-10 lg:px-14 lg:py-14 2xl:px-16'
    >
      <h2 id='icons-title' className='text-3xl font-semibold tracking-tight sm:text-4xl'>
        Icon library
      </h2>
      {groups.map(({ id, title, icons }) => (
        <section key={id} aria-labelledby={`icons-${id}-title`}>
          <h3 id={`icons-${id}-title`} className='mb-3 text-sm font-medium text-neutral-600 dark:text-neutral-400'>
            {title}
          </h3>
          <ul role='list' className='grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3 xl:grid-cols-8'>
            {icons.map(([slug, name]) => {
              const src = `/icons/${id === 'utility' ? 'clay' : 'brands'}/${slug}.svg`;

              return (
                <li key={slug}>
                  <a
                    href={src}
                    download={id === 'utility' ? `clay-${slug}.svg` : `${slug}.svg`}
                    aria-label={`Download ${name} SVG`}
                    className={cn(
                      'group relative flex h-full min-w-0 flex-col items-center justify-end gap-2 rounded-xl px-2 pb-3 pt-5 text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600',
                      id === 'utility' && 'border border-neutral-200 bg-neutral-50 transition-colors hover:bg-white dark:border-neutral-800 dark:bg-neutral-900 dark:hover:bg-neutral-800'
                    )}
                  >
                    <Download aria-hidden='true' className='absolute right-2 top-2 size-3.5 text-neutral-500 group-hover:text-neutral-950 dark:text-neutral-400 dark:group-hover:text-white' />
                    <Image
                      src={src}
                      alt=''
                      width={72}
                      height={72}
                      unoptimized
                      className={cn(
                        'size-[72px] motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-focus-visible:-translate-y-0.5',
                        (slug === 'github' || slug === 'chatgpt') && 'dark:brightness-0 dark:invert'
                      )}
                    />
                    <span className='text-xs font-medium sm:text-sm'>{name}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </section>
  );
}
