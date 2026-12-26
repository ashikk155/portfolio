import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ParticleStage } from "@/components/ParticleStage";
import { Chapter, Letters, SiteHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "WeCare service booking",
  description: "A Django service booking platform by Ashik Tomy with three role-based dashboards and Razorpay payments.",
  alternates: { canonical: "/projects/wecare" },
};

const roles = [
  { name: "Customer", how: "Browses services, books one and pays online." },
  { name: "Service provider", how: "Accepts jobs and marks them completed." },
  { name: "Admin", how: "Sees every order and assigns an employee to it." },
];

export default function WeCare() {
  return (
    <>
      <ParticleStage />
      <SiteHeader />
      <main id="main" className="case">
        <Chapter id="top" scene="house" theme="green" className="open right">
          <div className="pin">
            <div className="txt">
              <h1><Letters>WeCare</Letters></h1>
              <p>A platform for booking care at home, from babysitting to pet and vehicle care. I built it as a Web Developer Intern at Soften Technologies.</p>
              <p>Django, Python, MySQL, Razorpay, JavaScript. 2025.</p>
            </div>
          </div>
        </Chapter>

        <Chapter id="story" scene="orbit" theme="green" className="flow">
          <div className="reveal">
            <h2>Three people, three dashboards</h2>
            <ol className="stages">{roles.map((r) => <li key={r.name}><h3>{r.name}</h3><p>{r.how}</p></li>)}</ol>
          </div>

          <div className="reveal block"><h2>One booking, start to finish</h2><p>The customer picks a service from the menu and pays. The order then waits for an admin.</p></div>
          <figure className="reveal shot">
            <Image src="/projects/wecare/user.png" width={1865} height={869} sizes="(max-width: 820px) 46rem, 92vw" alt="The customer home page with its services menu open." />
            <figcaption>The customer picks a service.</figcaption>
          </figure>
          <figure className="reveal shot">
            <Image src="/projects/wecare/admin.png" width={1779} height={859} sizes="(max-width: 820px) 46rem, 92vw" alt="The admin table of bookings with status menus and an Appoint button on each row. Names are covered." />
            <figcaption>The admin accepts it and appoints an employee. Personal details are covered.</figcaption>
          </figure>
          <figure className="reveal shot">
            <Image src="/projects/wecare/servicebook.png" width={1888} height={440} sizes="(max-width: 820px) 46rem, 92vw" alt="The customer’s service book listing payment and work status." />
            <figcaption>The customer follows payment and work status.</figcaption>
          </figure>

          <div className="reveal block">
            <h2>Payments</h2>
            <p>I integrated Razorpay on both sides. The server creates the order, the browser opens the checkout, and the server verifies the signature before the booking is marked as paid.</p>
          </div>

          <p className="next"><Link href="/projects/apds">Next: Adversarial Prompt Detection System</Link></p>
        </Chapter>
      </main>
    </>
  );
}
