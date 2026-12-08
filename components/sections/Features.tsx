"use client";

import { useState } from "react";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { Icon } from "@/components/ui/Icon";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

// Each card covers something no other section explains. Sending a request,
// the Google link step, low-rating follow-up, Direct Google mode and the
// Customers list are already shown in How It Works, so they don't repeat here.
const KEY_FEATURES = [
  {
    icon: "qr",
    title: "In-Person QR Code",
    description: "Standing with a happy customer? Show your code. They scan it with their camera and land right on your Google review page.",
    screen: "/images/mockups/app-qr-code.png",
    screenAlt: "Nudgli full-screen QR code that opens the business's Google review page",
  },
  {
    icon: "home",
    title: "Know What Needs You",
    description: "Who to call back, which happy customers are still waiting for your Google link, and how your texts are doing. Handle it and it clears.",
    screen: "/images/mockups/app-home.png",
    screenAlt: "Nudgli Home with Send Request and Show QR buttons, a Needs you list, and monthly results",
  },
  {
    icon: "reply",
    title: "Two-Way Texting",
    description: "Texts come from your own local business number. When a customer replies, even with a photo, it lands in your Inbox so you can call or text back.",
    screen: "/images/mockups/app-inbox.png",
    screenAlt: "Nudgli Inbox showing a customer's text message with call, text and resolve actions",
  },
  {
    icon: "bell",
    title: "Instant Alerts",
    description: "Get a push notification the moment a customer rates you or texts back, so the Google link goes out while the job is fresh.",
    screen: "/images/mockups/push-notification.svg",
    screenAlt: "Phone lock screen showing Nudgli notifications for a new 5-star rating and a customer reply",
  },
  {
    icon: "lock",
    title: "Built-In Safeguards",
    description: "Warns before you text the same customer twice, never repeats a Google link, handles STOP replies automatically, and tells you if a text didn't go through.",
    screen: "/images/mockups/duplicate-protection.svg",
    screenAlt: "Nudgli warning that this customer was already texted 4 hours ago, with options to cancel or send anyway",
  },
];

export function Features() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeFeature = KEY_FEATURES[activeIndex];

  return (
    <SectionWrapper id="features" background="white" sectionClassName="!pt-4 lg:!pt-8">
      {/* "No complexity" callout */}
      <AnimateOnScroll animation="fade-slide-up">
        <div className="bg-mint rounded-2xl p-6 md:p-8 text-center max-w-3xl mx-auto mb-10">
          <p className="text-xl md:text-2xl font-bold text-navy">
            Not just a review tool. Your ongoing feedback engine.
          </p>
          <p className="mt-2 text-sm text-gray-500">
            Collect real feedback after every job. Send your Google link when you&apos;re ready. Nudgli grows with your business.
          </p>
        </div>
      </AnimateOnScroll>

      <div className="text-center mb-10">
        <AnimateOnScroll animation="fade-slide-up">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy">
            Everything You Need
          </h2>
          <p className="mt-3 text-lg text-gray-500 max-w-xl mx-auto">
            Completely mobile. Your customer list builds itself. No integrations. No complicated setup. If you can send a text, you can use Nudgli.
          </p>
        </AnimateOnScroll>
      </div>

      {/* Two-column layout: features + interactive phone mockup */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center max-w-6xl mx-auto">
        {/* Left: Feature cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {KEY_FEATURES.map((feature, index) => (
            <button
              key={feature.title}
              onClick={() => setActiveIndex(index)}
              onMouseEnter={() => setActiveIndex(index)}
              className={`text-left rounded-2xl p-5 h-full flex flex-col transition-all duration-200 ${
                index === KEY_FEATURES.length - 1 && KEY_FEATURES.length % 2 === 1 ? "sm:col-span-2" : ""
              } ${
                index === activeIndex
                  ? "bg-mint ring-2 ring-teal shadow-md"
                  : "bg-gray hover:shadow-sm hover:-translate-y-0.5"
              }`}
            >
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${
                index === activeIndex ? "bg-teal" : "bg-mint"
              }`}>
                <Icon
                  name={feature.icon}
                  size={18}
                  className={index === activeIndex ? "text-white" : "text-teal"}
                  ariaHidden
                />
              </div>
              <h3 className="text-base font-semibold text-navy mb-1.5">{feature.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{feature.description}</p>
            </button>
          ))}
        </div>

        {/* Right: Phone mockup that changes based on selected feature */}
        <AnimateOnScroll animation="fade-slide-up" delay={200}>
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Phone frame */}
              <div className="relative rounded-[40px] bg-gray-900 p-3 shadow-2xl overflow-hidden">
                <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 w-[80px] h-[24px] bg-black rounded-full" />
                <div className="rounded-[28px] overflow-hidden bg-white w-[260px] h-[520px] sm:w-[280px] sm:h-[560px] relative" style={{ isolation: "isolate" }}>
                  {KEY_FEATURES.map((feature, index) => (
                    <img
                      key={feature.title}
                      src={feature.screen}
                      alt={feature.screenAlt}
                      width={280}
                      height={560}
                      className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-300 ${
                        index === activeIndex ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Feature label badge */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg border border-gray-100 px-4 py-2.5 flex items-center gap-2 transition-all duration-300">
                <div className="w-8 h-8 rounded-full bg-mint flex items-center justify-center">
                  <Icon name={activeFeature.icon} size={16} className="text-teal" ariaHidden />
                </div>
                <div>
                  <p className="text-xs font-semibold text-navy">{activeFeature.title}</p>
                  <p className="text-[10px] text-gray-400">Tap a feature to explore</p>
                </div>
              </div>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </SectionWrapper>
  );
}
