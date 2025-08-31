'use client';

import * as React from 'react';
import '@/lib/env';
import { ArticlesList } from './components/ArticlesList';


export default function HomePage() {
  return (
    <main>
      <section className='bg-no-repeat  bg-cover'>
        <div className='backdrop-blur-sm bg-black/5'>
          <div className='layout relative flex min-h-screen  items-center justify-center py-12 text-center'>
            <div className='mt-6 w-full grid grid-cols-12 md:grid-cols-12'>
              <div className='col-span-12 xs:col-span-12 sm:col-span-12 md:col-span-12'>
                <ArticlesList />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
