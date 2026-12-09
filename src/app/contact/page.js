import Image from "next/image";
import Link from "next/link";
import Backdrop from "@/components/Backdrop";
import { address, email } from "@/lib/company";
import { pageMeta } from "@/lib/seo";
import ContactForm from "./ContactForm";

export const metadata = pageMeta({
  title: "Contact us",
  description: "Ask about the My Loving Day app, your data, or working with us.",
  path: "/contact",
});

export default function Contact() {
  return (
    <main id="main">
      <section className="page-hero textured">
        <Backdrop />
        <div className="wrap">
          <h1>Contact us</h1>
          <p>Questions about the app, your data or the launch? Write to us.</p>
        </div>
      </section>

      <section className="contact textured">
        <Backdrop tone="white" />
        <div className="wrap contact-grid">
          <ContactForm />
          <aside>
            <Image src="/logo.png" alt="My Loving Day: connect with your loved ones" width={573} height={576} sizes="240px" />
            <h2>Email</h2>
            <p>
              <a href={`mailto:${email}`}>{email}</a>
            </p>
            <h2>Post</h2>
            <address>
              {address.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>
            <h2>Quick answers</h2>
            <p>
              Privacy, scheduling and what you can store are covered in <Link href="/#faq">good questions</Link>.
            </p>
          </aside>
        </div>
      </section>
    </main>
  );
}
