"use client";

import Image from "next/image";
import { useRef } from "react";
import { instagramPosts, recordStories } from "@/data/editorial";
import { Chapter } from "../Chrome";
import { ArrowLeft, ArrowRight } from "../Icons";

export function Record() {
  const rail = useRef<HTMLUListElement>(null);

  function move(direction: -1 | 1) {
    const node = rail.current;
    if (!node) return;
    node.scrollBy({ left: direction * (node.clientWidth * 0.72), behavior: "smooth" });
  }

  return (
    <Chapter
      id="record"
      label="The public record"
      title="Recent institutional developments."
      intro="News items and posts as CIT published them."
    >
      <div className="mt-10 grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <a
          href={recordStories[0].href}
          className="group relative isolate flex min-h-[320px] flex-col justify-end overflow-hidden rounded-[16px] p-6 text-white"
        >
          <Image
            src="/photos/ukm-day.jpg"
            alt=""
            fill
            sizes="(min-width: 1024px) 55vw, 92vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,17,20,0.15)_0%,rgba(16,17,20,0.9)_100%)]" />
          <span className="relative font-narrow text-[13.5px] uppercase tracking-[0.12em] text-gold">
            {recordStories[0].date}
          </span>
          <h3 className="relative mt-2 max-w-[30ch] text-[clamp(22px,2.4vw,30px)] font-semibold leading-[1.15] tracking-[-0.02em]">
            {recordStories[0].title}
          </h3>
        </a>

        <div className="grid gap-4">
          {recordStories.slice(1).map((story) => (
            <a
              key={story.href}
              href={story.href}
              className="group flex flex-col gap-1.5 rounded-[14px] border border-line p-5 transition-colors hover:border-maroon"
            >
              <span className="font-narrow text-[13px] uppercase tracking-[0.1em] text-slate-ink">
                {story.date}
              </span>
              <span className="text-[16px] font-medium leading-[1.35] group-hover:text-maroon">
                {story.title}
              </span>
            </a>
          ))}
        </div>
      </div>

      <div className="mt-12 border-t border-line pt-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-narrow text-[clamp(20px,2vw,26px)] font-bold uppercase tracking-[0.1em] text-maroon">
              Latest from Instagram
            </p>
            <a
              href="https://www.instagram.com/calvinuni/"
              className="mt-1 inline-block text-[17px] font-semibold hover:text-maroon"
            >
              @calvinuni
            </a>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Previous posts"
              className="grid size-10 place-items-center rounded-full border border-line hover:border-maroon hover:text-maroon"
            >
              <ArrowLeft className="size-[18px]" />
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Next posts"
              className="grid size-10 place-items-center rounded-full border border-line hover:border-maroon hover:text-maroon"
            >
              <ArrowRight className="size-[18px]" />
            </button>
          </div>
        </div>

        <ul
          ref={rail}
          className="mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {instagramPosts.map((post) => (
            <li key={post.href} className="w-[min(78vw,260px)] shrink-0 snap-start">
              <a
                href={post.href}
                className="group flex h-full flex-col overflow-hidden rounded-[14px] border border-line bg-paper transition-colors hover:border-maroon"
              >
                <span className="relative block aspect-[4/5] overflow-hidden bg-paper-2">
                  <Image
                    src={post.image}
                    alt={post.alt}
                    fill
                    sizes="260px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </span>
                <span className="flex flex-1 flex-col gap-1.5 p-4">
                  <span className="font-narrow text-[13px] uppercase tracking-[0.1em] text-slate-ink">
                    {post.date}
                  </span>
                  <span className="line-clamp-4 text-[14px] leading-[1.5] text-slate-ink">
                    {post.caption}
                  </span>
                </span>
              </a>
            </li>
          ))}
          <li className="w-[min(78vw,260px)] shrink-0 snap-start">
            <a
              href="https://www.instagram.com/calvinuni/"
              className="flex h-full flex-col justify-between rounded-[14px] bg-[#101114] p-5 text-white"
            >
              <span className="text-[15px] font-semibold text-gold">@calvinuni</span>
              <span className="mt-6 text-[15px] leading-[1.5] text-white/80">
                Every post, story and reel from the institute.
              </span>
              <span className="group/cta mt-6 inline-flex items-center gap-2 text-[15px] font-medium text-gold">
                See all posts <ArrowRight className="size-[15px] transition-transform group-hover/cta:translate-x-0.5" />
              </span>
            </a>
          </li>
        </ul>
      </div>
    </Chapter>
  );
}
