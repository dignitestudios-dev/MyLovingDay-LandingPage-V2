import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { readPost } from "@/lib/post";
import { shareImage } from "@/lib/seo";
import Backdrop from "./Backdrop";
import OpenInApp from "./OpenInApp";
import Stores from "./Stores";

// The page a shared post link opens: the post as it looks in the app,
// beside a way to open it there. Used by /posts/[id] and /post/[id].

export async function postMetadata({ params, searchParams }) {
  const post = readPost((await params).id, await searchParams);
  const title = post.missing ? "Post not found" : post.title;
  const description = post.missing ? "This post link is incorrect, has expired, or was removed." : post.caption || post.meta.text;
  const own = post.image && !post.image.startsWith("/");
  const images = own ? [{ url: post.image, alt: post.title }] : [shareImage];
  return {
    title,
    description,
    alternates: { canonical: `/posts/${encodeURIComponent((await params).id)}` },
    robots: { index: false, follow: false },
    openGraph: { type: "article", siteName: "My Loving Day", locale: "en_US", title: `${title} | My Loving Day`, description, images },
    twitter: { card: "summary_large_image", title: `${title} | My Loving Day`, description, images },
  };
}

export default function PostPage({ params, searchParams }) {
  return (
    <main id="main">
      <section className="post-hero textured">
        <Backdrop />
        <Suspense fallback={<div className="wrap post-grid" aria-busy="true" />}>
          <Post params={params} searchParams={searchParams} />
        </Suspense>
      </section>
    </main>
  );
}

async function Post({ params, searchParams }) {
  const post = readPost((await params).id, await searchParams);

  return (
    <div className="wrap post-grid">
      <Phone post={post} />
      <div className="post-copy">
        {post.missing ? (
          <>
            <p className="post-badge" data-missing>
              Link not found
            </p>
            <h1>This post isn’t available</h1>
            <p>The link is incorrect, has expired, or the post was removed. You can still see what My Loving Day is about.</p>
            <Link className="button" href="/">
              Go to the homepage
            </Link>
          </>
        ) : (
          <>
            <p className="post-badge">{post.meta.badge}</p>
            <h1>{post.meta.headline}</h1>
            <p>{post.meta.text}</p>
            <OpenInApp href={post.appLink} label="Open in the app" />
          </>
        )}
        <Stores />
      </div>
    </div>
  );
}

function Phone({ post }) {
  return (
    <div className="post-phone">
      <div className="post-screen">
        <div className="post-status" aria-hidden="true">
          <span>9:41</span>
          <i />
          <svg viewBox="0 0 34 12">
            <path d="M1 9h2v2H1zM5 7h2v4H5zM9 5h2v6H9zM13 3h2v8h-2z" />
            <rect x="19" y="1.5" width="13" height="9" rx="2.5" fill="none" stroke="currentColor" />
            <rect x="21" y="3.5" width="9" height="5" rx="1" />
          </svg>
        </div>
        <div className="post-bar">
          <Link href="/" aria-label="My Loving Day home">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </Link>
          <span>{post.missing ? "Post" : post.meta.label}</span>
        </div>

        {post.missing ? (
          <div className="post-missing">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7.5v5.5M12 16.5v.01" />
            </svg>
            <h2>Post not found</h2>
            <p>This link may be wrong, or the post may have been removed.</p>
          </div>
        ) : (
          <article className="post-card" tabIndex={0} aria-label="Shared post">
            <header>
              <Image src="/logo.png" alt="" width={573} height={576} sizes="44px" />
              <span>
                <strong>My Loving Day</strong>
                <small>{post.meta.badge}</small>
              </span>
            </header>
            <Media post={post} />
            <div className="post-actions" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
              </svg>
              <svg viewBox="0 0 24 24">
                <path d="M4 12a8 8 0 1 1 3.2 6.4L4 19.5l1-3.4A8 8 0 0 1 4 12zM9 10.5h6M9 13.5h4" />
              </svg>
              <svg viewBox="0 0 24 24">
                <path d="M4 4l17 8-17 8 3-8zM7 12h6" />
              </svg>
            </div>
            <h2>{post.title}</h2>
            {post.caption && <p>{post.caption}</p>}
          </article>
        )}
      </div>
    </div>
  );
}

function Media({ post }) {
  if (!post.image) {
    return (
      <div className="post-media post-media-empty textured" data-type={post.type}>
        <Backdrop />
        <span>{post.meta.label}</span>
      </div>
    );
  }
  return (
    <div className="post-media" data-type={post.type}>
      {/* Shared images can come from any host, so they skip next/image. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={post.image} alt={post.title} referrerPolicy="no-referrer" />
      {post.type === "angel_video" && (
        <span className="post-play" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M8 5.5v13l10.5-6.5z" />
          </svg>
        </span>
      )}
    </div>
  );
}
