"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight, Menu, X, Globe2, FileText, ClipboardList, Laptop,
  Printer, Mail, Megaphone, MonitorSmartphone, Headset, ShieldCheck,
  Clock3, BadgeCheck, HeartHandshake, Phone, MessageCircle, Send,
  ChevronDown, MapPin, Sparkles, CheckCircle2
} from "lucide-react";

const phone = "01855592000";
const email = "ayesha520@gmail.com";
const wa = "https://wa.me/8801855592000";

const services = [
  { icon: ClipboardList, title: "Online Application Services", text: "Friendly assistance with online forms, applications and document submissions." },
  { icon: Globe2, title: "Government Online Services", text: "Guidance with available public-service portals. We are an independent service provider." },
  { icon: FileText, title: "Digital Documentation", text: "Document typing, formatting, scanning and preparation support." },
  { icon: BadgeCheck, title: "Online Registration", text: "Step-by-step support for eligible online registrations and account setup." },
  { icon: Laptop, title: "Computer & Internet Services", text: "Everyday computer, browsing, email and internet-related assistance." },
  { icon: Printer, title: "Printing & Photocopy", text: "Convenient printing, photocopying and document handling services." },
  { icon: Mail, title: "Email & Account Assistance", text: "Help with email setup, account access and basic digital account tasks." },
  { icon: Megaphone, title: "Digital Marketing Support", text: "Practical support for online promotion and digital presence." },
  { icon: MonitorSmartphone, title: "Website & Online Business", text: "Support for websites and getting your business online." },
  { icon: Headset, title: "General Online Assistance", text: "A helpful point of contact for common online service needs." }
];

const faqs = [
  ["What services do you provide?", "We provide online application assistance, digital documentation, computer and internet services, printing, account assistance and other digital support."],
  ["How can I request a service?", "Call us, send an email or contact us on WhatsApp. Tell us what you need and we will explain the next steps."],
  ["Can I visit the office?", "Please contact us first to confirm the current office location and opening hours."],
  ["Are you an official government office?", "No. Ayesha Online Poient is an independent online service and digital assistance provider. We do not claim affiliation with any government agency."]
];

function Logo() {
  return <a href="#home" className="brand" aria-label="Ayesha Online Poient home">
    <span className="brand-mark"><Globe2 size={25}/><span className="cursor-mark">↗</span></span>
    <span><strong>Ayesha <em>Online Poient</em></strong><small>Your Trusted Digital Partner</small></span>
  </a>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [sent, setSent] = useState(false);

  const nav = [["Home", "#home"], ["Services", "#services"], ["About", "#about"], ["Why Us", "#why-us"], ["Contact", "#contact"]];

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "");
    const message = String(data.get("message") || "");
    const subject = encodeURIComponent(`Website enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nPhone: ${data.get("contact")}\n\n${message}`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return <main>
    <div className="topline"><div className="wrap top-inner"><span><Sparkles size={14}/> Your reliable local digital service point</span><span className="top-contact"><Phone size={13}/> {phone} <i/> <Mail size={13}/> {email}</span></div></div>
    <header className="header">
      <div className="wrap nav-wrap">
        <Logo/>
        <nav className={menuOpen ? "nav-links show" : "nav-links"}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="nav-cta" href={wa} target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp Us</a>
        </nav>
        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
      </div>
    </header>

    <section className="hero" id="home">
      <div className="hero-glow glow-one"/><div className="hero-glow glow-two"/>
      <div className="wrap hero-grid">
        <motion.div className="hero-copy" initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.7}}>
          <div className="eyebrow"><span className="eyebrow-dot"/> ONLINE SERVICES · DIGITAL SOLUTIONS</div>
          <h1>Your Trusted Partner for <span>Online Services</span> & Digital Solutions.</h1>
          <p className="hero-lead">Smart digital solutions, reliable online services, and professional customer support — all in one place.</p>
          <div className="hero-actions">
            <a className="btn btn-gold" href="#services">Explore Our Services <ArrowRight size={17}/></a>
            <a className="btn btn-outline" href="#contact">Contact Us</a>
          </div>
          <div className="trust-line"><span><ShieldCheck size={17}/> Customer-focused support</span><span><CheckCircle2 size={17}/> Helpful guidance</span></div>
        </motion.div>
        <motion.div className="hero-visual" initial={{opacity:0,scale:.96}} animate={{opacity:1,scale:1}} transition={{duration:.8,delay:.15}}>
          <div className="visual-frame">
            <Image src="/storefront.webp" alt="Ayesha Online Poient office storefront" fill priority sizes="(max-width: 900px) 100vw, 50vw" className="store-image"/>
            <div className="image-caption"><span className="caption-icon"><Globe2 size={20}/></span><span><b>Ayesha Online Poient</b><small>Your trusted digital partner</small></span><span className="online-pill"><i/> Available by enquiry</span></div>
          </div>
          <div className="floating-card"><span className="float-icon"><HeartHandshake size={22}/></span><span><b>Here to help</b><small>Friendly service, clear guidance</small></span></div>
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
        </motion.div>
      </div>
      <div className="hero-bottom"><div className="wrap hero-bottom-inner"><span>Simple solutions for everyday digital needs</span><span className="bottom-line"/></div></div>
    </section>

    <section className="trust-strip"><div className="wrap trust-grid">
      <div><ShieldCheck/><span><b>Reliable Assistance</b><small>Clear, helpful guidance</small></span></div>
      <div><Clock3/><span><b>Convenient Support</b><small>Contact us when you need help</small></span></div>
      <div><HeartHandshake/><span><b>Customer First</b><small>Friendly service experience</small></span></div>
      <div><BadgeCheck/><span><b>One Service Point</b><small>Multiple digital needs</small></span></div>
    </div></section>

    <section className="section services-section" id="services">
      <div className="wrap">
        <div className="section-head"><div className="eyebrow dark-eyebrow">WHAT WE CAN HELP WITH</div><h2>Digital services, <span>made simpler.</span></h2><p>Practical support for your everyday online and digital needs.</p></div>
        <div className="service-grid">{services.map((s,i) => <motion.article className="service-card" key={s.title} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{delay:(i%5)*.06,duration:.45}}>
          <div className="service-icon"><s.icon size={23}/></div><h3>{s.title}</h3><p>{s.text}</p><a href="#contact">Ask about this service <ArrowRight size={14}/></a>
        </motion.article>)}</div>
      </div>
    </section>

    <section className="about-section section" id="about">
      <div className="wrap about-grid">
        <div className="about-photo"><Image src="/storefront.webp" alt="Ayesha Online Poient office" fill sizes="(max-width: 800px) 100vw, 45vw" className="about-image"/><div className="photo-tag"><Globe2/><span><b>Ayesha Online Poient</b><small>Online Service · Digital Solution</small></span></div></div>
        <div className="about-copy"><div className="eyebrow dark-eyebrow">ABOUT OUR BUSINESS</div><h2>Making digital services <span>easier for everyone.</span></h2><p>Ayesha Online Poient is committed to providing reliable, efficient, and customer-friendly online services and digital solutions. Our goal is to make digital services easier and more accessible for everyone.</p><ul><li><CheckCircle2/> Helpful, customer-friendly assistance</li><li><CheckCircle2/> Support for everyday digital tasks</li><li><CheckCircle2/> Clear communication from start to finish</li></ul><a className="btn btn-blue" href="#contact">Get in Touch <ArrowRight size={17}/></a></div>
      </div>
    </section>

    <section className="why-section section" id="why-us"><div className="wrap">
      <div className="section-head"><div className="eyebrow">THE AYESHA DIFFERENCE</div><h2>A service experience <span>you can feel good about.</span></h2><p>We focus on making your online service experience straightforward and welcoming.</p></div>
      <div className="why-grid">
        {[["Customer Satisfaction","We listen carefully and aim to make every interaction helpful.",HeartHandshake],["Reliable Service","We value clear information and dependable assistance.",ShieldCheck],["Professional Support","Friendly, respectful help for your digital service needs.",Headset],["Fast Assistance","We aim to respond promptly and guide you through the process.",Clock3],["Affordable Solutions","We discuss service requirements clearly before proceeding.",BadgeCheck],["Customer-Friendly","Simple explanations and support without unnecessary complexity.",Sparkles]].map(([title,text,Icon]:any)=><div className="why-card" key={title}><Icon/><h3>{title}</h3><p>{text}</p></div>)}
      </div>
    </div></section>

    <section className="contact-band"><div className="wrap band-inner"><div><div className="eyebrow">LET'S GET STARTED</div><h2>Need a hand with an online service?</h2><p>Talk to Ayesha Online Poient. We’re happy to hear what you need.</p></div><a className="btn btn-gold" href={wa} target="_blank" rel="noreferrer"><MessageCircle size={18}/> Chat on WhatsApp <ArrowRight size={17}/></a></div></section>

    <section className="section contact-section" id="contact"><div className="wrap contact-grid">
      <div className="contact-copy"><div className="eyebrow dark-eyebrow">CONTACT US</div><h2>Let’s make it <span>happen.</span></h2><p>Have a question or need help with a service? Reach out using any of the options below.</p>
        <a className="contact-method" href="tel:+8801855592000"><span><Phone/></span><div><small>Call us</small><b>{phone}</b></div><ArrowRight/></a>
        <a className="contact-method" href={wa} target="_blank" rel="noreferrer"><span className="whatsapp-icon"><MessageCircle/></span><div><small>WhatsApp</small><b>Chat with us</b></div><ArrowRight/></a>
        <a className="contact-method" href={`mailto:${email}`}><span><Mail/></span><div><small>Email us</small><b>{email}</b></div><ArrowRight/></a>
        <div className="location-note"><MapPin size={18}/><span><b>Visit our office</b><small>Contact us for the current office address and opening hours.</small></span></div>
      </div>
      <form className="contact-form" onSubmit={handleSubmit}><div className="form-heading"><h3>Send us a message</h3><p>Fill in the details and your email app will open with your enquiry.</p></div>
        <label>Your name<input name="name" placeholder="Enter your name" required/></label>
        <label>Phone number<input name="contact" type="tel" placeholder="Your contact number"/></label>
        <label>How can we help?<textarea name="message" rows={4} placeholder="Tell us briefly what service you need..." required/></label>
        <button className="btn btn-blue submit-btn" type="submit">Prepare Email <Send size={17}/></button>
        {sent && <p className="form-note">Your email app should open with the enquiry details. If it did not, email us directly at {email}.</p>}
        <small className="privacy-note">Please do not include passwords, OTPs or sensitive account information.</small>
      </form>
    </div></section>

    <section className="faq-section section"><div className="wrap faq-wrap"><div className="section-head"><div className="eyebrow dark-eyebrow">NEED TO KNOW</div><h2>Frequently asked <span>questions.</span></h2></div><div className="faq-list">{faqs.map(([q,a],i)=><div className={`faq-item ${openFaq===i?"active":""}`} key={q}><button onClick={()=>setOpenFaq(openFaq===i?null:i)}><span>{q}</span><ChevronDown size={19}/></button>{openFaq===i&&<p>{a}</p>}</div>)}</div></div></section>

    <footer className="footer"><div className="wrap footer-main"><div className="footer-about"><Logo/><p>Online services and digital solutions with helpful, customer-friendly support.</p><div className="footer-social"><a href={wa} aria-label="WhatsApp" target="_blank" rel="noreferrer"><MessageCircle/></a><a href={`mailto:${email}`} aria-label="Email"><Mail/></a></div></div><div className="footer-links"><h4>Explore</h4><a href="#home">Home</a><a href="#services">Our Services</a><a href="#about">About Us</a><a href="#why-us">Why Choose Us</a></div><div className="footer-links"><h4>Contact</h4><a href="tel:+8801855592000">{phone}</a><a href={`mailto:${email}`}>{email}</a><a href={wa} target="_blank" rel="noreferrer">WhatsApp Support</a></div><div className="footer-note"><h4>Our promise</h4><p>Clear guidance. Friendly support. Practical digital solutions.</p><span><ShieldCheck size={16}/> Your Trusted Digital Partner</span></div></div>
      <div className="wrap footer-bottom"><span>© {new Date().getFullYear()} Ayesha Online Poient. All rights reserved.</span><span><a href="/privacy">Privacy Policy</a><a href="/terms">Terms & Conditions</a></span></div>
    </footer>
    <a className="floating-wa" href={wa} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle size={25}/></a>
  </main>;
}
