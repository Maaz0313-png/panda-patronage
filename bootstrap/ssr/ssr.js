import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { useAnimation, motion, useInView, AnimatePresence, useCycle } from "framer-motion";
import React, { useRef, useMemo, useCallback, useEffect, useState } from "react";
import { SmileyIcon, TwitterLogoIcon, DribbbleLogoIcon, LinkedinLogoIcon, TextBIcon, TextItalicIcon, TextUnderlineIcon, TextStrikethroughIcon, CodeIcon, ListBulletsIcon, ListNumbersIcon, QuotesIcon, TextAlignLeftIcon, TextAlignCenterIcon, TextAlignRightIcon, LinkIcon, ArrowsOutCardinalIcon, PlusIcon, XIcon, ImageSquareIcon, ArrowLeftIcon, EyeIcon, PencilIcon, TrashIcon, UserIcon, TagIcon, CheckCircleIcon, XCircleIcon, FileArrowDownIcon, MagnifyingGlassIcon, EnvelopeIcon, PhoneIcon, BuildingOfficeIcon, CalendarIcon, ArticleIcon, BriefcaseIcon, ChatCircleIcon, ClockIcon, EyeSlashIcon, HouseIcon, ListIcon, CaretDownIcon, KeyIcon, SignOutIcon, CalendarBlankIcon, ArrowUpRightIcon, CaretLeftIcon, CaretRightIcon, ChatsIcon, PhoneCallIcon, MapPinIcon, RocketIcon, ArrowRightIcon, UsersThreeIcon, GearIcon } from "@phosphor-icons/react";
import { Head, useForm, router, Link as Link$1, usePage, createInertiaApp } from "@inertiajs/react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import TextAlign from "@tiptap/extension-text-align";
import Underline from "@tiptap/extension-underline";
import Placeholder from "@tiptap/extension-placeholder";
import axios from "axios";
import { route as route$1 } from "ziggy-js";
import toast, { Toaster } from "react-hot-toast";
import { renderToString } from "react-dom/server";
function ScrollReveal({
  children,
  className = "",
  delay = 0,
  duration = 0.3,
  style = {},
  as = "div",
  alt,
  src,
  threshold = 0.15,
  rootMargin = "0px",
  triggerOnce = false,
  customEasing = [0.25, 0.46, 0.45, 0.94],
  // cubic-bezier for smooth easing
  translateY = 40,
  disabled = false
}) {
  const elementRef = useRef(null);
  const observerRef = useRef(null);
  const lastScrollY = useRef(
    typeof window !== "undefined" ? window.scrollY : 0
  );
  const animationFrameRef = useRef(null);
  const hasAnimated = useRef(false);
  const isScrollingDown = useRef(true);
  const controls = useAnimation();
  const prefersReducedMotion = useMemo(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);
  const debouncedScrollHandler = useCallback(() => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    animationFrameRef.current = requestAnimationFrame(() => {
      try {
        const currentScrollY = window.scrollY;
        isScrollingDown.current = currentScrollY > lastScrollY.current;
        lastScrollY.current = currentScrollY;
      } catch (error) {
        console.warn("ScrollReveal: Error in scroll handler:", error);
      }
    });
  }, []);
  const handleIntersection = useCallback(
    (entries) => {
      try {
        const [entry] = entries;
        const isIntersecting = entry.isIntersecting;
        const shouldAnimateIn = isIntersecting && isScrollingDown.current && (!triggerOnce || !hasAnimated.current) && !disabled;
        if (shouldAnimateIn) {
          hasAnimated.current = true;
          controls.start({
            opacity: 1,
            y: 0,
            transition: {
              duration: prefersReducedMotion ? 0 : duration,
              delay: prefersReducedMotion ? 0 : delay,
              ease: customEasing
            }
          });
        } else if (!isIntersecting && !triggerOnce && !hasAnimated.current) {
          controls.start({
            opacity: 0,
            y: translateY,
            transition: {
              duration: prefersReducedMotion ? 0 : duration * 0.5,
              ease: customEasing
            }
          });
        }
      } catch (error) {
        console.warn(
          "ScrollReveal: Error in intersection handler:",
          error
        );
      }
    },
    [
      controls,
      delay,
      duration,
      triggerOnce,
      customEasing,
      translateY,
      disabled,
      prefersReducedMotion
    ]
  );
  useEffect(() => {
    if (!elementRef.current || typeof window === "undefined") return;
    try {
      observerRef.current = new IntersectionObserver(handleIntersection, {
        threshold,
        rootMargin,
        // Use passive observation for better performance
        passive: true
      });
      observerRef.current.observe(elementRef.current);
      window.addEventListener("scroll", debouncedScrollHandler, {
        passive: true
      });
      return () => {
        if (observerRef.current) {
          observerRef.current.disconnect();
        }
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
        window.removeEventListener("scroll", debouncedScrollHandler);
      };
    } catch (error) {
      console.warn("ScrollReveal: Error initializing observer:", error);
    }
  }, [handleIntersection, threshold, rootMargin, debouncedScrollHandler]);
  const MotionComponent = useMemo(() => {
    try {
      return motion[as] || motion.div;
    } catch (error) {
      console.warn(
        "ScrollReveal: Invalid motion component, falling back to div:",
        error
      );
      return motion.div;
    }
  }, [as]);
  const extraProps = useMemo(() => {
    const props = {};
    if (as === "img") {
      if (alt) props.alt = alt;
      if (src) props.src = src;
    }
    return props;
  }, [as, alt, src]);
  const optimizedStyle = useMemo(
    () => ({
      ...style,
      // Enable hardware acceleration
      willChange: "transform, opacity",
      // Ensure proper layering
      transform: "translateZ(0)",
      ...style
      // Allow style overrides
    }),
    [style]
  );
  if (disabled || prefersReducedMotion) {
    const StaticComponent = as === "div" ? "div" : as;
    return /* @__PURE__ */ jsx(
      StaticComponent,
      {
        ref: elementRef,
        className,
        style: optimizedStyle,
        ...extraProps,
        children
      }
    );
  }
  return /* @__PURE__ */ jsx(
    MotionComponent,
    {
      ref: elementRef,
      initial: {
        opacity: 0,
        y: translateY,
        // Ensure transforms are GPU-accelerated
        transform: "translateZ(0)"
      },
      animate: controls,
      className,
      style: optimizedStyle,
      ...extraProps,
      children
    }
  );
}
const VendorSection = () => {
  return /* @__PURE__ */ jsx("div", { className: "bg-transparent py-10", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto flex max-w-[1200px] flex-col items-center rounded-[32px] bg-white px-8 pt-12 pb-8 shadow-sm", children: [
    /* @__PURE__ */ jsxs(ScrollReveal, { className: "tablet:flex-row mx-4 mb-8 flex w-full flex-col items-center justify-between", children: [
      /* @__PURE__ */ jsx("h1", { className: "tablet:w-[524px] tablet:text-left tablet:text-4xl tablet:font-bold mx-auto mb-4 justify-start text-center text-2xl leading-tight", children: "Not sure how to choose a vendor?" }),
      /* @__PURE__ */ jsx("p", { className: "tablet:w-[420px] tablet:text-left tablet:text-lg mx-auto mb-8 max-w-[600px] justify-end text-center text-base font-normal text-[#222]", children: "At Fulcrum we always find a way, also, we are courageously honest and we most certainly give a damn." })
    ] }),
    /* @__PURE__ */ jsx(
      ScrollReveal,
      {
        as: "img",
        src: "/images/misc/vendor-workstation.jpg",
        alt: "Workstation",
        className: "block h-[360px] w-full max-w-[1136px] rounded-[28px] object-cover"
      }
    )
  ] }) });
};
const DirectorSection = () => /* @__PURE__ */ jsx("div", { className: "flex w-full flex-col items-center bg-transparent py-8", children: /* @__PURE__ */ jsx("div", { className: "tablet:px-16 mx-auto flex w-full max-w-[1200px] flex-col items-center rounded-[32px] bg-white px-4 py-16 shadow-sm", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center", children: [
  /* @__PURE__ */ jsx(ScrollReveal, { className: "mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-[#e6e6e6] bg-[rgb(245,246,249)]", children: /* @__PURE__ */ jsx(SmileyIcon, { size: 32, weight: "duotone" }) }),
  /* @__PURE__ */ jsx(
    ScrollReveal,
    {
      as: "h2",
      className: "font-roboto tablet:text-4xl mb-4 text-center text-2xl font-bold",
      children: "Insights from Our Director"
    }
  ),
  /* @__PURE__ */ jsx(
    ScrollReveal,
    {
      as: "p",
      className: "font-roboto tablet:text-lg mb-8 max-w-2xl text-center text-base text-gray-500",
      children: "Hear directly from our Agency Director about how Neutra is shaping the future of digital design and innovation."
    }
  ),
  /* @__PURE__ */ jsxs(ScrollReveal, { className: "mt-4 flex flex-col items-center", children: [
    /* @__PURE__ */ jsx("span", { className: "font-greatvibes mb-2 text-[48px] leading-none text-gray-800", children: "David Johnson" }),
    /* @__PURE__ */ jsx("span", { className: "font-roboto text-xs tracking-widest text-gray-400 uppercase", children: "CEO FOUNDER" })
  ] })
] }) }) });
const StatsSection = () => /* @__PURE__ */ jsx("div", { className: "flex w-full flex-col items-center bg-transparent py-0", children: /* @__PURE__ */ jsx("div", { className: "mx-auto flex w-full max-w-[1200px] flex-col items-center rounded-[32px] bg-white px-4 py-12 shadow-sm tablet:px-16", children: /* @__PURE__ */ jsxs(ScrollReveal, { className: "grid w-full grid-cols-1 gap-6 tablet:grid-cols-4", children: [
  /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center", children: [
    /* @__PURE__ */ jsx("span", { className: "font-roboto tablet:text-4xl text-2xl font-bold text-gray-800", children: "700+" }),
    /* @__PURE__ */ jsx("span", { className: "font-roboto mt-1 text-base tablet:text-lg text-gray-400", children: "Clients" })
  ] }),
  /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center", children: [
    /* @__PURE__ */ jsx("span", { className: "font-roboto tablet:text-4xl text-2xl font-bold text-gray-800", children: "40K" }),
    /* @__PURE__ */ jsx("span", { className: "font-roboto mt-1 text-base tablet:text-lg text-gray-400", children: "Projects" })
  ] }),
  /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center", children: [
    /* @__PURE__ */ jsx("span", { className: "font-roboto tablet:text-4xl text-2xl font-bold text-gray-800", children: "10K+" }),
    /* @__PURE__ */ jsx("span", { className: "font-roboto mt-1 text-base tablet:text-lg text-gray-400", children: "Units sold" })
  ] }),
  /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center", children: [
    /* @__PURE__ */ jsx("span", { className: "font-roboto tablet:text-4xl text-2xl font-bold text-gray-800", children: "99K+" }),
    /* @__PURE__ */ jsx("span", { className: "font-roboto mt-1 text-base tablet:text-lg text-gray-400", children: "Designed" })
  ] })
] }) }) });
const teamMembers = [
  {
    name: "Michael Lee",
    role: "Analyst",
    img: "/images/team/michael-lee.jpg",
    socials: {
      twitter: "#",
      dribbble: "#",
      linkedin: "#"
    }
  },
  {
    name: "Chris Wilson",
    role: "Customer Support",
    img: "/images/team/chris-wilson.jpg",
    socials: {
      twitter: "#",
      dribbble: "#",
      linkedin: "#"
    }
  },
  {
    name: "Emily Brown",
    role: "Designer",
    img: "/images/team/emily-brown.jpg",
    socials: {
      twitter: "#",
      dribbble: "#",
      linkedin: "#"
    }
  },
  {
    name: "Olena Kurcherenko",
    role: "Designer",
    img: "/images/team/olena-kurcherenko.jpg",
    socials: {
      twitter: "#",
      dribbble: "#",
      linkedin: "#"
    }
  },
  {
    name: "Anastasia Solovyova",
    role: "Product Manager",
    img: "/images/team/anastasia-solovyova-team.jpg",
    socials: {
      twitter: "#",
      dribbble: "#",
      linkedin: "#"
    }
  },
  {
    name: "Sarah Smith",
    role: "Project Manager",
    img: "/images/team/sarah-smith.jpg",
    socials: {
      twitter: "#",
      dribbble: "#",
      linkedin: "#"
    }
  },
  {
    name: "David Johnson",
    role: "Founder",
    img: "/images/team/david-johnson.jpg",
    socials: {
      twitter: "#",
      dribbble: "#",
      linkedin: "#"
    }
  }
];
const TeamSection = () => /* @__PURE__ */ jsx("section", { className: "bg-transparent py-20", children: /* @__PURE__ */ jsxs("div", { className: "w-full max-w-7xl px-6", children: [
  /* @__PURE__ */ jsx(
    ScrollReveal,
    {
      as: "h2",
      className: "tablet:text-4xl tablet:font-bold mb-4 w-full text-center text-2xl leading-11 font-normal [word-break:break-word]",
      children: "Meet the Minds Behind Neutra"
    }
  ),
  /* @__PURE__ */ jsx(
    ScrollReveal,
    {
      as: "p",
      className: "tablet:text-lg mx-auto mb-14 max-w-[560px] text-center text-base font-normal text-gray-600",
      children: "Discover the talented individuals who bring Neutra to life, each dedicated to pushing the boundaries of digital design."
    }
  ),
  /* @__PURE__ */ jsx("div", { className: "tablet:grid-cols-3 desktop:grid-cols-4 grid grid-cols-2 justify-items-center [column-gap:16px] [row-gap:32px]", children: teamMembers.map((member) => /* @__PURE__ */ jsxs(
    ScrollReveal,
    {
      className: "flex w-full max-w-[276px] flex-col items-start",
      children: [
        /* @__PURE__ */ jsx("div", { className: "xs:rounded-3xl mb-6 aspect-square w-full max-w-[276px] rounded-2xl sm:rounded-4xl", children: /* @__PURE__ */ jsx(
          "img",
          {
            src: member.img,
            alt: member.name,
            className: "size-full rounded-[inherit] object-cover object-center"
          }
        ) }),
        /* @__PURE__ */ jsx("h5", { className: "mb-1 w-full text-left text-lg font-normal", children: member.name }),
        /* @__PURE__ */ jsx("div", { className: "mb-4 w-full text-left text-sm font-normal text-gray-500", children: member.role }),
        /* @__PURE__ */ jsxs("div", { className: "flex w-full gap-3 text-left text-gray-400", children: [
          /* @__PURE__ */ jsx("a", { href: member.socials.twitter, "aria-label": "Twitter", children: /* @__PURE__ */ jsx(TwitterLogoIcon, { size: 20, weight: "duotone" }) }),
          /* @__PURE__ */ jsx("a", { href: member.socials.dribbble, "aria-label": "Dribbble", children: /* @__PURE__ */ jsx(DribbbleLogoIcon, { size: 20, weight: "duotone" }) }),
          /* @__PURE__ */ jsx("a", { href: member.socials.linkedin, "aria-label": "LinkedIn", children: /* @__PURE__ */ jsx(LinkedinLogoIcon, { size: 20, weight: "duotone" }) })
        ] })
      ]
    },
    member.name
  )) })
] }) });
const faqs = [
  {
    q: "Customized packages?",
    a: "Yes, we understand that every business is unique. We create flexible, customized packages that cater to your specific needs and budget."
  },
  {
    q: "Insights?",
    a: "We rely on data-driven insights and key performance indicators (KPIs) to track progress. You'll receive weekly updates and reports."
  },
  {
    q: "services offered?",
    a: "We provide comprehensive marketing solutions, including SM management, paid advertising, branding, content creation, SEO, email marketing, and full-funnel strategy"
  },
  {
    q: "Expect results?",
    a: "Results vary depending on your goals and the services you select. Typically, clients see noticeable improvements within the first 90 days."
  },
  {
    q: "Pricing?",
    a: "Our pricing depends on the services and scope of work required. We offer flexible payment plans to accommodate businesses of all sizes."
  },
  {
    q: "Get started?",
    a: "Getting started is easy! Simply reach out to us via our contact form or schedule a free consultation. Let's discuss how we can help your brand grow."
  }
];
const FaqsSection = () => /* @__PURE__ */ jsx(ScrollReveal, { children: /* @__PURE__ */ jsxs("section", { className: "tablet:px-6 flex w-full flex-col items-center bg-[#f7f7f9] px-4 py-16", children: [
  /* @__PURE__ */ jsxs("div", { className: "mb-10 text-center", children: [
    /* @__PURE__ */ jsx("h2", { className: "tablet:text-4xl tablet:font-bold mb-2 text-2xl", children: "FAQs" }),
    /* @__PURE__ */ jsx("p", { className: "tablet:text-lg mx-auto max-w-2xl text-base text-gray-500", children: "To make things easier, we've compiled a list of frequently asked questions to address your concerns." })
  ] }),
  /* @__PURE__ */ jsx("div", { className: "tablet:gap-x-10 tablet:gap-y-8 tablet:grid-cols-3 grid w-full max-w-6xl grid-cols-1 gap-x-6 gap-y-6", children: faqs.map((faq, i) => /* @__PURE__ */ jsx(ScrollReveal, { delay: i * 0.05, children: /* @__PURE__ */ jsxs("div", { className: "h-full rounded-xl bg-white p-5 text-left shadow-sm", children: [
    /* @__PURE__ */ jsx("div", { className: "tablet:text-lg mb-1 text-base font-semibold text-gray-900", children: faq.q }),
    /* @__PURE__ */ jsx("div", { className: "tablet:text-base text-sm leading-relaxed text-gray-500", children: faq.a })
  ] }) }, i)) })
] }) });
const SeoHead = ({
  title,
  description,
  keywords,
  canonical,
  ogTitle,
  ogDescription,
  ogImage,
  ogUrl,
  ogType = "website",
  twitterCard = "summary_large_image",
  twitterTitle,
  twitterDescription,
  twitterImage,
  twitterSite = "@pandapatronage",
  robots = "index, follow",
  author = "Panda Patronage",
  structuredData = null,
  additionalMeta = {}
}) => {
  const formattedTitle = title && !title.includes("Panda Patronage") && title !== "Panda Patronage - Digital Marketing & Web Development Agency" ? `${title} | Panda Patronage` : title || "Panda Patronage - Digital Marketing & Web Development Agency";
  const finalOgTitle = ogTitle || formattedTitle;
  const finalOgDescription = ogDescription || description;
  const finalTwitterTitle = twitterTitle || formattedTitle;
  const finalTwitterDescription = twitterDescription || description;
  const finalTwitterImage = twitterImage || ogImage;
  return /* @__PURE__ */ jsxs(Head, { children: [
    /* @__PURE__ */ jsx("title", { children: formattedTitle }),
    description && /* @__PURE__ */ jsx("meta", { name: "description", content: description }),
    keywords && /* @__PURE__ */ jsx("meta", { name: "keywords", content: keywords }),
    author && /* @__PURE__ */ jsx("meta", { name: "author", content: author }),
    /* @__PURE__ */ jsx("meta", { name: "robots", content: robots }),
    canonical && /* @__PURE__ */ jsx("link", { rel: "canonical", href: canonical }),
    /* @__PURE__ */ jsx("meta", { property: "og:title", content: finalOgTitle }),
    finalOgDescription && /* @__PURE__ */ jsx("meta", { property: "og:description", content: finalOgDescription }),
    /* @__PURE__ */ jsx("meta", { property: "og:type", content: ogType }),
    /* @__PURE__ */ jsx("meta", { property: "og:site_name", content: "Panda Patronage" }),
    ogUrl && /* @__PURE__ */ jsx("meta", { property: "og:url", content: ogUrl }),
    ogImage && /* @__PURE__ */ jsx("meta", { property: "og:image", content: ogImage }),
    ogImage && /* @__PURE__ */ jsx("meta", { property: "og:image:alt", content: `${formattedTitle} - Panda Patronage` }),
    /* @__PURE__ */ jsx("meta", { name: "twitter:card", content: twitterCard }),
    /* @__PURE__ */ jsx("meta", { name: "twitter:site", content: twitterSite }),
    /* @__PURE__ */ jsx("meta", { name: "twitter:title", content: finalTwitterTitle }),
    finalTwitterDescription && /* @__PURE__ */ jsx("meta", { name: "twitter:description", content: finalTwitterDescription }),
    finalTwitterImage && /* @__PURE__ */ jsx("meta", { name: "twitter:image", content: finalTwitterImage }),
    Object.entries(additionalMeta).map(([key, value]) => /* @__PURE__ */ jsx("meta", { name: key, content: value }, key)),
    structuredData && /* @__PURE__ */ jsx("script", { type: "application/ld+json", children: JSON.stringify(structuredData) }),
    /* @__PURE__ */ jsx("link", { rel: "icon", type: "image/x-icon", href: "/images/misc/logo.png" }),
    /* @__PURE__ */ jsx("link", { rel: "apple-touch-icon", href: "/images/misc/logo.png" }),
    /* @__PURE__ */ jsx("meta", { name: "viewport", content: "width=device-width, initial-scale=1" }),
    /* @__PURE__ */ jsx("meta", { httpEquiv: "Content-Type", content: "text/html; charset=utf-8" }),
    /* @__PURE__ */ jsx("meta", { name: "language", content: "English" }),
    /* @__PURE__ */ jsx("meta", { name: "revisit-after", content: "7 days" }),
    /* @__PURE__ */ jsx("meta", { name: "distribution", content: "web" }),
    /* @__PURE__ */ jsx("meta", { name: "rating", content: "general" })
  ] });
};
const About = ({ seoData }) => {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      SeoHead,
      {
        title: seoData?.meta?.title,
        description: seoData?.meta?.description,
        keywords: seoData?.meta?.keywords,
        canonical: seoData?.meta?.canonical,
        ogTitle: seoData?.meta?.["og:title"],
        ogDescription: seoData?.meta?.["og:description"],
        ogImage: seoData?.meta?.["og:image"],
        ogUrl: seoData?.meta?.["og:url"],
        ogType: seoData?.meta?.["og:type"],
        twitterTitle: seoData?.meta?.["twitter:title"],
        twitterDescription: seoData?.meta?.["twitter:description"],
        twitterImage: seoData?.meta?.["twitter:image"],
        structuredData: seoData?.structuredData
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "px-4", children: [
      /* @__PURE__ */ jsx(VendorSection, {}),
      /* @__PURE__ */ jsx(DirectorSection, {}),
      /* @__PURE__ */ jsx(StatsSection, {}),
      /* @__PURE__ */ jsx(TeamSection, {}),
      /* @__PURE__ */ jsx(FaqsSection, {})
    ] })
  ] });
};
const __vite_glob_0_0 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: About
}, Symbol.toStringTag, { value: "Module" }));
const TiptapEditor = ({
  value = "",
  onChange,
  placeholder = "Write something...",
  style = {},
  className = ""
}) => {
  const [selectionVersion, setSelectionVersion] = useState(0);
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3, 4, 5, 6]
        }
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: "text-blue-600 underline"
        }
      }),
      TextAlign.configure({
        types: ["heading", "paragraph"]
      }),
      Underline,
      Placeholder.configure({
        placeholder
      })
    ],
    content: value,
    onUpdate: ({ editor: editor2 }) => {
      const html = editor2.getHTML();
      if (onChange) {
        onChange(html);
      }
    },
    onSelectionUpdate: () => {
      setSelectionVersion((v) => v + 1);
    },
    editorProps: {
      attributes: {
        class: "prose prose-sm max-w-none focus:outline-none p-4"
      }
    }
  });
  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value || "");
    }
  }, [value, editor]);
  if (!editor) {
    return null;
  }
  const ToolbarButton = ({ onClick, isActive, children, title }) => /* @__PURE__ */ jsx(
    "button",
    {
      type: "button",
      onClick,
      className: `rounded p-2 transition-colors hover:bg-gray-100 ${isActive ? "border border-blue-300 bg-blue-100 text-blue-900" : "text-gray-600"}`,
      title,
      children
    }
  );
  const ToolbarDivider = () => /* @__PURE__ */ jsx("div", { className: "mx-1 h-6 w-px bg-gray-300" });
  const handleHeadingChange = (level) => {
    if (!editor) return;
    editor.chain().focus();
    const { from, to } = editor.state.selection;
    const hasSelection = from !== to;
    if (hasSelection) {
      const selectedText = editor.state.doc.textBetween(from, to);
      editor.commands.deleteRange({ from, to });
      if (level === 0) {
        editor.commands.insertContentAt(from, `<p>${selectedText}</p>`);
      } else {
        editor.commands.insertContentAt(
          from,
          `<h${level}>${selectedText}</h${level}>`
        );
      }
      editor.commands.setTextSelection(from, from + selectedText.length);
    } else {
      if (level === 0) {
        editor.chain().focus().setParagraph().run();
      } else {
        editor.chain().focus().setHeading({ level }).run();
      }
    }
  };
  const getCurrentHeadingLevel = () => {
    if (!editor) return 0;
    const { from, to } = editor.state.selection;
    let foundLevel = null;
    editor.state.doc.nodesBetween(from, to, (node) => {
      if (node.type.name === "heading") {
        if (foundLevel === null) foundLevel = node.attrs.level;
        else if (foundLevel !== node.attrs.level) foundLevel = 0;
      } else if (node.type.name !== "text") {
        if (foundLevel === null) foundLevel = 0;
      }
    });
    if (foundLevel !== null) return foundLevel;
    const { $anchor } = editor.state.selection;
    const currentNode = $anchor.parent;
    if (currentNode.type.name === "heading") {
      return currentNode.attrs.level;
    }
    for (let level = 1; level <= 6; level++) {
      if (editor.isActive("heading", { level })) {
        return level;
      }
    }
    return 0;
  };
  const handleTextFormatting = (command) => {
    if (!editor) return;
    const { from, to } = editor.state.selection;
    const hasSelection = from !== to;
    editor.chain().focus();
    if (hasSelection) {
      command();
    } else {
      command();
    }
  };
  const handleLinkInsertion = () => {
    if (!editor) return;
    const { from, to } = editor.state.selection;
    const hasSelection = from !== to;
    if (hasSelection) {
      const url = window.prompt("Enter URL:");
      if (url) {
        editor.chain().focus().setLink({ href: url }).run();
      }
    } else {
      const linkText = window.prompt("Enter link text:");
      if (linkText) {
        const url = window.prompt("Enter URL:");
        if (url) {
          editor.chain().focus().insertContent(`<a href="${url}">${linkText}</a>`).run();
        }
      }
    }
  };
  const handleListToggle = (listType) => {
    if (!editor) return;
    const { from, to } = editor.state.selection;
    const hasSelection = from !== to;
    editor.chain().focus();
    if (hasSelection) {
      if (listType === "bullet") {
        editor.chain().focus().toggleBulletList().run();
      } else if (listType === "ordered") {
        editor.chain().focus().toggleOrderedList().run();
      }
    } else {
      if (listType === "bullet") {
        editor.chain().focus().toggleBulletList().run();
      } else if (listType === "ordered") {
        editor.chain().focus().toggleOrderedList().run();
      }
    }
  };
  const handleBlockquoteToggle = () => {
    if (!editor) return;
    const { from, to } = editor.state.selection;
    const hasSelection = from !== to;
    editor.chain().focus();
    if (hasSelection) {
      editor.chain().focus().toggleBlockquote().run();
    } else {
      editor.chain().focus().toggleBlockquote().run();
    }
  };
  const handleTextAlign = (alignment) => {
    if (!editor) return;
    const { from, to } = editor.state.selection;
    const hasSelection = from !== to;
    editor.chain().focus();
    if (hasSelection) {
      editor.chain().focus().setTextAlign(alignment).run();
    } else {
      editor.chain().focus().setTextAlign(alignment).run();
    }
  };
  return /* @__PURE__ */ jsxs(
    "div",
    {
      className: `tiptap-editor rounded-md border border-gray-300 ${className}`,
      style,
      children: [
        /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-1 border-b border-gray-300 bg-gray-50 p-2", children: [
          /* @__PURE__ */ jsxs(
            "select",
            {
              onChange: (e) => {
                const level = parseInt(e.target.value);
                handleHeadingChange(level);
              },
              value: getCurrentHeadingLevel(),
              className: "rounded border border-gray-300 bg-white px-2 py-1 text-sm",
              children: [
                /* @__PURE__ */ jsx("option", { value: 0, children: "Paragraph" }),
                /* @__PURE__ */ jsx("option", { value: 1, children: "Heading 1" }),
                /* @__PURE__ */ jsx("option", { value: 2, children: "Heading 2" }),
                /* @__PURE__ */ jsx("option", { value: 3, children: "Heading 3" }),
                /* @__PURE__ */ jsx("option", { value: 4, children: "Heading 4" }),
                /* @__PURE__ */ jsx("option", { value: 5, children: "Heading 5" }),
                /* @__PURE__ */ jsx("option", { value: 6, children: "Heading 6" })
              ]
            }
          ),
          /* @__PURE__ */ jsx(ToolbarDivider, {}),
          /* @__PURE__ */ jsx(
            ToolbarButton,
            {
              onClick: () => handleTextFormatting(
                () => editor.chain().focus().toggleBold().run()
              ),
              isActive: editor.isActive("bold"),
              title: "Bold",
              children: /* @__PURE__ */ jsx(TextBIcon, { className: "h-4 w-4" })
            }
          ),
          /* @__PURE__ */ jsx(
            ToolbarButton,
            {
              onClick: () => handleTextFormatting(
                () => editor.chain().focus().toggleItalic().run()
              ),
              isActive: editor.isActive("italic"),
              title: "Italic",
              children: /* @__PURE__ */ jsx(TextItalicIcon, { className: "h-4 w-4" })
            }
          ),
          /* @__PURE__ */ jsx(
            ToolbarButton,
            {
              onClick: () => handleTextFormatting(
                () => editor.chain().focus().toggleUnderline().run()
              ),
              isActive: editor.isActive("underline"),
              title: "Underline",
              children: /* @__PURE__ */ jsx(TextUnderlineIcon, { className: "h-4 w-4" })
            }
          ),
          /* @__PURE__ */ jsx(
            ToolbarButton,
            {
              onClick: () => handleTextFormatting(
                () => editor.chain().focus().toggleStrike().run()
              ),
              isActive: editor.isActive("strike"),
              title: "Strikethrough",
              children: /* @__PURE__ */ jsx(TextStrikethroughIcon, { className: "h-4 w-4" })
            }
          ),
          /* @__PURE__ */ jsx(
            ToolbarButton,
            {
              onClick: () => handleTextFormatting(
                () => editor.chain().focus().toggleCode().run()
              ),
              isActive: editor.isActive("code"),
              title: "Code",
              children: /* @__PURE__ */ jsx(CodeIcon, { className: "h-4 w-4" })
            }
          ),
          /* @__PURE__ */ jsx(ToolbarDivider, {}),
          /* @__PURE__ */ jsx(
            ToolbarButton,
            {
              onClick: () => handleListToggle("bullet"),
              isActive: editor.isActive("bulletList"),
              title: "Bullet List",
              children: /* @__PURE__ */ jsx(ListBulletsIcon, { className: "h-4 w-4" })
            }
          ),
          /* @__PURE__ */ jsx(
            ToolbarButton,
            {
              onClick: () => handleListToggle("ordered"),
              isActive: editor.isActive("orderedList"),
              title: "Numbered List",
              children: /* @__PURE__ */ jsx(ListNumbersIcon, { className: "h-4 w-4" })
            }
          ),
          /* @__PURE__ */ jsx(ToolbarDivider, {}),
          /* @__PURE__ */ jsx(
            ToolbarButton,
            {
              onClick: handleBlockquoteToggle,
              isActive: editor.isActive("blockquote"),
              title: "Blockquote",
              children: /* @__PURE__ */ jsx(QuotesIcon, { className: "h-4 w-4" })
            }
          ),
          /* @__PURE__ */ jsx(ToolbarDivider, {}),
          /* @__PURE__ */ jsx(
            ToolbarButton,
            {
              onClick: () => handleTextAlign("left"),
              isActive: editor.isActive({ textAlign: "left" }),
              title: "Align Left",
              children: /* @__PURE__ */ jsx(TextAlignLeftIcon, { className: "h-4 w-4" })
            }
          ),
          /* @__PURE__ */ jsx(
            ToolbarButton,
            {
              onClick: () => handleTextAlign("center"),
              isActive: editor.isActive({ textAlign: "center" }),
              title: "Align Center",
              children: /* @__PURE__ */ jsx(TextAlignCenterIcon, { className: "h-4 w-4" })
            }
          ),
          /* @__PURE__ */ jsx(
            ToolbarButton,
            {
              onClick: () => handleTextAlign("right"),
              isActive: editor.isActive({ textAlign: "right" }),
              title: "Align Right",
              children: /* @__PURE__ */ jsx(TextAlignRightIcon, { className: "h-4 w-4" })
            }
          ),
          /* @__PURE__ */ jsx(ToolbarDivider, {}),
          /* @__PURE__ */ jsx(
            ToolbarButton,
            {
              onClick: handleLinkInsertion,
              isActive: editor.isActive("link"),
              title: "Add Link",
              children: /* @__PURE__ */ jsx(LinkIcon, { className: "h-4 w-4" })
            }
          ),
          /* @__PURE__ */ jsx(
            ToolbarButton,
            {
              onClick: () => editor.chain().focus().setHorizontalRule().run(),
              title: "Horizontal Rule",
              children: /* @__PURE__ */ jsx("div", { className: "flex h-4 w-4 items-center justify-center", children: /* @__PURE__ */ jsx("div", { className: "h-px w-3 bg-gray-600" }) })
            }
          )
        ] }),
        /* @__PURE__ */ jsx("div", { className: "tiptap-content-wrapper", children: /* @__PURE__ */ jsx(EditorContent, { editor }) })
      ]
    }
  );
};
const DragDropImageUpload = ({
  onFileSelect,
  onInsert = null,
  preview = null,
  onRemove = null,
  onReorder = null,
  accept = "image/*",
  multiple = false,
  className = "",
  label = "Upload image",
  description = "PNG, JPG, GIF up to 2MB"
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [draggedIndex, setDraggedIndex] = useState(null);
  const fileInputRef = useRef(null);
  const handleDragOver = (e) => {
    e.preventDefault();
    if (e.dataTransfer.types.includes("Files")) {
      setIsDragOver(true);
    }
  };
  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };
  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.types.includes("Files")) {
      const files = Array.from(e.dataTransfer.files);
      const imageFiles = files.filter(
        (file) => file.type.startsWith("image/")
      );
      if (imageFiles.length > 0) {
        if (multiple) {
          onFileSelect(imageFiles);
        } else {
          onFileSelect(imageFiles[0]);
        }
      }
    }
  };
  const handleFileInputChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      if (multiple) {
        onFileSelect(files);
      } else {
        onFileSelect(files[0]);
      }
    }
  };
  const handleClick = () => {
    fileInputRef.current?.click();
  };
  const handleInsertClick = (insertIndex) => {
    if (onInsert) {
      const input = document.createElement("input");
      input.type = "file";
      input.accept = accept;
      input.multiple = multiple;
      input.onchange = (e) => {
        const files = Array.from(e.target.files);
        if (files.length > 0) {
          onInsert(files, insertIndex);
        }
      };
      input.click();
    } else {
      handleClick();
    }
  };
  const handleImageDragStart = (e, index) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/image-reorder", index.toString());
  };
  const handleImageDragOver = (e, index) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.types.includes("text/image-reorder")) {
      e.dataTransfer.dropEffect = "move";
    }
  };
  const handleImageDrop = (e, dropIndex) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.types.includes("text/image-reorder")) {
      if (draggedIndex !== null && draggedIndex !== dropIndex && onReorder) {
        onReorder(draggedIndex, dropIndex);
      }
    }
    setDraggedIndex(null);
  };
  const handleImageDragEnd = () => {
    setDraggedIndex(null);
  };
  return /* @__PURE__ */ jsxs("div", { className: `relative ${className}`, children: [
    /* @__PURE__ */ jsx(
      "div",
      {
        className: `flex cursor-pointer justify-center rounded-md border-2 border-dashed px-6 pt-5 pb-6 transition-colors ${isDragOver ? "border-indigo-400 bg-indigo-50" : "border-gray-300 hover:border-gray-400"}`,
        onDragOver: handleDragOver,
        onDragLeave: handleDragLeave,
        onDrop: handleDrop,
        onClick: handleClick,
        children: /* @__PURE__ */ jsx("div", { className: "space-y-1 text-center", children: preview ? /* @__PURE__ */ jsx("div", { className: "relative", children: Array.isArray(preview) ? /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4", children: preview.map((img, index) => /* @__PURE__ */ jsxs(
          "div",
          {
            className: `group relative cursor-move ${draggedIndex === index ? "opacity-50" : ""}`,
            draggable: onReorder ? true : false,
            onDragStart: (e) => handleImageDragStart(e, index),
            onDragOver: (e) => handleImageDragOver(e),
            onDrop: (e) => handleImageDrop(e, index),
            onDragEnd: handleImageDragEnd,
            children: [
              /* @__PURE__ */ jsx(
                "img",
                {
                  src: img,
                  alt: `Preview ${index + 1}`,
                  className: "h-24 w-full rounded-lg object-cover"
                }
              ),
              onReorder && /* @__PURE__ */ jsx("div", { className: "absolute top-1 left-1", children: /* @__PURE__ */ jsx(ArrowsOutCardinalIcon, { className: "h-4 w-4 text-white opacity-0 drop-shadow-lg transition-opacity group-hover:opacity-100" }) }),
              /* @__PURE__ */ jsxs("div", { className: "absolute top-0 right-0 -mt-2 -mr-2 flex space-x-1", children: [
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "button",
                    onClick: (e) => {
                      e.stopPropagation();
                      handleInsertClick(
                        index + 1
                      );
                    },
                    className: "rounded-full bg-indigo-500 p-1 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100 hover:bg-indigo-600",
                    title: "Add more images",
                    children: /* @__PURE__ */ jsx(PlusIcon, { className: "h-3 w-3" })
                  }
                ),
                onRemove && /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "button",
                    onClick: (e) => {
                      e.stopPropagation();
                      onRemove(index);
                    },
                    className: "rounded-full bg-red-500 p-1 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100 hover:bg-red-600",
                    title: "Remove image",
                    children: /* @__PURE__ */ jsx(XIcon, { className: "h-3 w-3" })
                  }
                )
              ] })
            ]
          },
          index
        )) }) : /* @__PURE__ */ jsxs("div", { className: "group relative", children: [
          /* @__PURE__ */ jsx(
            "img",
            {
              src: preview,
              alt: "Preview",
              className: "mx-auto h-32 w-auto rounded-lg object-contain"
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "absolute top-0 right-0 -mt-2 -mr-2 flex space-x-1", children: [
            /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                onClick: (e) => {
                  e.stopPropagation();
                  handleClick();
                },
                className: "rounded-full bg-indigo-500 p-1 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100 hover:bg-indigo-600",
                title: "Replace image",
                children: /* @__PURE__ */ jsx(ImageSquareIcon, { className: "h-3 w-3" })
              }
            ),
            onRemove && /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                onClick: (e) => {
                  e.stopPropagation();
                  onRemove();
                },
                className: "rounded-full bg-red-500 p-1 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100 hover:bg-red-600",
                title: "Remove image",
                children: /* @__PURE__ */ jsx(XIcon, { className: "h-3 w-3" })
              }
            )
          ] })
        ] }) }) : /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx(ImageSquareIcon, { className: "mx-auto h-12 w-12 text-gray-400" }),
          /* @__PURE__ */ jsxs("div", { className: "flex text-sm text-gray-600", children: [
            /* @__PURE__ */ jsx("span", { className: "relative cursor-pointer rounded-md bg-white font-medium text-indigo-600 focus-within:ring-2 focus-within:ring-indigo-500 focus-within:ring-offset-2 focus-within:outline-none hover:text-indigo-500", children: label }),
            /* @__PURE__ */ jsx("p", { className: "pl-1", children: "or drag and drop" })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "text-xs text-gray-500", children: description })
        ] }) })
      }
    ),
    /* @__PURE__ */ jsx(
      "input",
      {
        ref: fileInputRef,
        type: "file",
        accept,
        multiple,
        onChange: handleFileInputChange,
        className: "sr-only"
      }
    )
  ] });
};
const Create$4 = ({ blogTags = [], authors = [] }) => {
  const [imagePreview, setImagePreview] = useState(null);
  const { data, setData, post, processing, errors } = useForm({
    title: "",
    excerpt: "",
    blog_tag_id: "",
    author_id: "",
    content: "",
    read_time: "",
    image: null,
    is_featured: false
  });
  const handleSubmit = (e) => {
    e.preventDefault();
    post("/admin/articles", { forceFormData: true });
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Head, { title: "Create Article" }),
    /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center", children: [
        /* @__PURE__ */ jsx(
          "button",
          {
            onClick: () => router.visit("/admin/articles"),
            className: "mr-4 p-2 text-gray-400 hover:text-gray-600",
            children: /* @__PURE__ */ jsx(ArrowLeftIcon, { className: "h-5 w-5" })
          }
        ),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h1", { className: "text-2xl font-semibold text-gray-900", children: "Create Article" }),
          /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-gray-600", children: "Add a new blog article" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [
        /* @__PURE__ */ jsx("div", { className: "bg-white px-4 py-5 shadow sm:rounded-lg sm:p-6", children: /* @__PURE__ */ jsxs("div", { className: "md:grid md:grid-cols-3 md:gap-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "md:col-span-1", children: [
            /* @__PURE__ */ jsx("h3", { className: "text-lg leading-6 font-medium text-gray-900", children: "Article Information" }),
            /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-gray-500", children: "Basic information about the article" })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "mt-5 md:col-span-2 md:mt-0", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-6 gap-6", children: [
            /* @__PURE__ */ jsxs("div", { className: "col-span-6", children: [
              /* @__PURE__ */ jsx(
                "label",
                {
                  htmlFor: "title",
                  className: "block text-sm font-medium text-gray-700",
                  children: "Title"
                }
              ),
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "text",
                  name: "title",
                  id: "title",
                  value: data.title,
                  onChange: (e) => setData("title", e.target.value),
                  className: `mt-1 block w-full rounded-md border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${errors.title ? "border-red-300" : ""}`
                }
              ),
              errors.title && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.title })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "col-span-6", children: [
              /* @__PURE__ */ jsx(
                "label",
                {
                  htmlFor: "excerpt",
                  className: "block text-sm font-medium text-gray-700",
                  children: "Excerpt (Optional)"
                }
              ),
              /* @__PURE__ */ jsx(
                "textarea",
                {
                  name: "excerpt",
                  id: "excerpt",
                  rows: 3,
                  value: data.excerpt,
                  onChange: (e) => setData(
                    "excerpt",
                    e.target.value
                  ),
                  className: `mt-1 block w-full rounded-md border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${errors.excerpt ? "border-red-300" : ""}`,
                  placeholder: "Brief excerpt or summary of the article..."
                }
              ),
              errors.excerpt && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.excerpt })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "col-span-6 sm:col-span-3", children: [
              /* @__PURE__ */ jsx(
                "label",
                {
                  htmlFor: "blog_tag_id",
                  className: "block text-sm font-medium text-gray-700",
                  children: "Blog Tag"
                }
              ),
              /* @__PURE__ */ jsxs(
                "select",
                {
                  name: "blog_tag_id",
                  id: "blog_tag_id",
                  value: data.blog_tag_id,
                  onChange: (e) => setData(
                    "blog_tag_id",
                    e.target.value
                  ),
                  className: `mt-1 block w-full rounded-md border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${errors.blog_tag_id ? "border-red-300" : ""}`,
                  children: [
                    /* @__PURE__ */ jsx("option", { value: "", children: "Select a tag" }),
                    blogTags.map((tag) => /* @__PURE__ */ jsx(
                      "option",
                      {
                        value: tag.id,
                        children: tag.name
                      },
                      tag.id
                    ))
                  ]
                }
              ),
              errors.blog_tag_id && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.blog_tag_id })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "col-span-6 sm:col-span-3", children: [
              /* @__PURE__ */ jsx(
                "label",
                {
                  htmlFor: "read_time",
                  className: "block text-sm font-medium text-gray-700",
                  children: "Read Time"
                }
              ),
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "text",
                  name: "read_time",
                  id: "read_time",
                  placeholder: "e.g., 5 min read",
                  value: data.read_time,
                  onChange: (e) => setData(
                    "read_time",
                    e.target.value
                  ),
                  className: `mt-1 block w-full rounded-md border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${errors.read_time ? "border-red-300" : ""}`
                }
              ),
              errors.read_time && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.read_time })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "col-span-6 sm:col-span-3", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center", children: [
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    id: "is_featured",
                    name: "is_featured",
                    type: "checkbox",
                    checked: data.is_featured,
                    onChange: (e) => setData(
                      "is_featured",
                      e.target.checked
                    ),
                    className: "h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                  }
                ),
                /* @__PURE__ */ jsx(
                  "label",
                  {
                    htmlFor: "is_featured",
                    className: "ml-2 block text-sm text-gray-900",
                    children: "Feature in Discover Section"
                  }
                )
              ] }),
              /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-gray-500", children: "Only 2 articles can be featured at a time" })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "col-span-6 sm:col-span-3", children: [
              /* @__PURE__ */ jsx(
                "label",
                {
                  htmlFor: "author_id",
                  className: "block text-sm font-medium text-gray-700",
                  children: "Author"
                }
              ),
              /* @__PURE__ */ jsxs(
                "select",
                {
                  name: "author_id",
                  id: "author_id",
                  value: data.author_id,
                  onChange: (e) => setData(
                    "author_id",
                    e.target.value
                  ),
                  className: `mt-1 block w-full rounded-md border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${errors.author_id ? "border-red-300" : ""}`,
                  children: [
                    /* @__PURE__ */ jsx("option", { value: "", children: "Select an author" }),
                    authors.map((author) => /* @__PURE__ */ jsx(
                      "option",
                      {
                        value: author.id,
                        children: author.name
                      },
                      author.id
                    ))
                  ]
                }
              ),
              errors.author_id && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.author_id })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "col-span-6", children: [
              /* @__PURE__ */ jsx("label", { className: "block text-sm font-medium text-gray-700", children: "Featured Image" }),
              /* @__PURE__ */ jsx("div", { className: "mt-1", children: /* @__PURE__ */ jsx(
                DragDropImageUpload,
                {
                  onFileSelect: (file) => {
                    setData("image", file);
                    const reader = new FileReader();
                    reader.onload = (e) => setImagePreview(
                      e.target.result
                    );
                    reader.readAsDataURL(file);
                  },
                  preview: imagePreview,
                  onRemove: () => {
                    setImagePreview(null);
                    setData("image", null);
                  },
                  label: "Upload featured image"
                }
              ) }),
              errors.image && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.image })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "col-span-6", children: [
              /* @__PURE__ */ jsx("label", { className: "mb-2 block text-sm font-medium text-gray-700", children: "Content" }),
              /* @__PURE__ */ jsx(
                TiptapEditor,
                {
                  value: data.content,
                  onChange: (content) => setData("content", content),
                  placeholder: "Write your article content...",
                  className: "mb-12"
                }
              ),
              errors.content && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.content })
            ] })
          ] }) })
        ] }) }),
        /* @__PURE__ */ jsxs("div", { className: "flex justify-end", children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              onClick: () => router.visit("/admin/articles"),
              className: "cursor-pointer rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "submit",
              disabled: processing,
              className: "ml-3 inline-flex cursor-pointer justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none disabled:opacity-50",
              children: processing ? "Creating..." : "Create Article"
            }
          )
        ] })
      ] })
    ] })
  ] });
};
const __vite_glob_0_1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Create$4
}, Symbol.toStringTag, { value: "Module" }));
const convertArrayToHtml = (contentArray) => {
  if (!Array.isArray(contentArray)) {
    return "";
  }
  return contentArray.map((block) => {
    if (typeof block === "string") {
      return `<p>${block}</p>`;
    }
    switch (block.type) {
      case "heading":
        return `<h2>${block.content}</h2>`;
      case "paragraph":
        return `<p>${block.content}</p>`;
      case "list":
        const listItems = block.content.split("\n").filter((item) => item.trim()).map((item) => `<li>${item.trim()}</li>`).join("");
        return `<ul>${listItems}</ul>`;
      case "quote":
        return `<blockquote>${block.content}</blockquote>`;
      default:
        return `<p>${block.content || block}</p>`;
    }
  }).join("");
};
const Edit$4 = ({ article, blogTags = [], authors = [] }) => {
  const [imagePreview, setImagePreview] = useState(article.image);
  const { data, setData, post, processing, errors } = useForm({
    title: article.title || "",
    excerpt: article.excerpt || "",
    blog_tag_id: article.blog_tag_id || "",
    author_id: article.author_id || "",
    content: typeof article.content === "string" ? article.content : Array.isArray(article.content) ? convertArrayToHtml(article.content) : "",
    read_time: article.read_time || "",
    image: null,
    is_featured: article.is_featured || false,
    _method: "PUT"
  });
  const handleSubmit = (e) => {
    e.preventDefault();
    post(`/admin/articles/${article.id}`, { forceFormData: true });
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Head, { title: `Edit Article - ${article.title}` }),
    /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center", children: [
        /* @__PURE__ */ jsx(
          "button",
          {
            onClick: () => router.visit("/admin/articles"),
            className: "mr-4 p-2 text-gray-400 hover:text-gray-600",
            children: /* @__PURE__ */ jsx(ArrowLeftIcon, { className: "h-5 w-5" })
          }
        ),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h1", { className: "text-2xl font-semibold text-gray-900", children: "Edit Article" }),
          /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-gray-600", children: "Update article information" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [
        /* @__PURE__ */ jsx("div", { className: "bg-white px-4 py-5 shadow sm:rounded-lg sm:p-6", children: /* @__PURE__ */ jsxs("div", { className: "md:grid md:grid-cols-3 md:gap-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "md:col-span-1", children: [
            /* @__PURE__ */ jsx("h3", { className: "text-lg leading-6 font-medium text-gray-900", children: "Article Information" }),
            /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-gray-500", children: "Basic information about the article" })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "mt-5 md:col-span-2 md:mt-0", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-6 gap-6", children: [
            /* @__PURE__ */ jsxs("div", { className: "col-span-6", children: [
              /* @__PURE__ */ jsx(
                "label",
                {
                  htmlFor: "title",
                  className: "block text-sm font-medium text-gray-700",
                  children: "Title"
                }
              ),
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "text",
                  name: "title",
                  id: "title",
                  value: data.title,
                  onChange: (e) => setData("title", e.target.value),
                  className: `mt-1 block w-full rounded-md border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 focus:outline-hidden sm:text-sm ${errors.title ? "border-red-300" : ""}`
                }
              ),
              errors.title && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.title })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "col-span-6", children: [
              /* @__PURE__ */ jsx(
                "label",
                {
                  htmlFor: "excerpt",
                  className: "block text-sm font-medium text-gray-700",
                  children: "Excerpt (Optional)"
                }
              ),
              /* @__PURE__ */ jsx(
                "textarea",
                {
                  name: "excerpt",
                  id: "excerpt",
                  rows: 3,
                  value: data.excerpt,
                  onChange: (e) => setData(
                    "excerpt",
                    e.target.value
                  ),
                  className: `mt-1 block w-full rounded-md border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${errors.excerpt ? "border-red-300" : ""}`,
                  placeholder: "Brief excerpt or summary of the article..."
                }
              ),
              errors.excerpt && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.excerpt })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "col-span-6 sm:col-span-3", children: [
              /* @__PURE__ */ jsx(
                "label",
                {
                  htmlFor: "blog_tag_id",
                  className: "block text-sm font-medium text-gray-700",
                  children: "Blog Tag"
                }
              ),
              /* @__PURE__ */ jsxs(
                "select",
                {
                  name: "blog_tag_id",
                  id: "blog_tag_id",
                  value: data.blog_tag_id,
                  onChange: (e) => setData(
                    "blog_tag_id",
                    e.target.value
                  ),
                  className: `mt-1 block w-full rounded-md border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${errors.blog_tag_id ? "border-red-300" : ""}`,
                  children: [
                    /* @__PURE__ */ jsx("option", { value: "", children: "Select a tag" }),
                    blogTags.map((tag) => /* @__PURE__ */ jsx(
                      "option",
                      {
                        value: tag.id,
                        children: tag.name
                      },
                      tag.id
                    ))
                  ]
                }
              ),
              errors.blog_tag_id && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.blog_tag_id })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "col-span-6 sm:col-span-3", children: [
              /* @__PURE__ */ jsx(
                "label",
                {
                  htmlFor: "read_time",
                  className: "block text-sm font-medium text-gray-700",
                  children: "Read Time"
                }
              ),
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "text",
                  name: "read_time",
                  id: "read_time",
                  placeholder: "e.g., 5 min read",
                  value: data.read_time,
                  onChange: (e) => setData(
                    "read_time",
                    e.target.value
                  ),
                  className: "mt-1 block w-full rounded-md border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "col-span-6 sm:col-span-3", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center", children: [
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    id: "is_featured",
                    name: "is_featured",
                    type: "checkbox",
                    checked: data.is_featured,
                    onChange: (e) => setData(
                      "is_featured",
                      e.target.checked
                    ),
                    className: "h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                  }
                ),
                /* @__PURE__ */ jsx(
                  "label",
                  {
                    htmlFor: "is_featured",
                    className: "ml-2 block text-sm text-gray-900",
                    children: "Feature in Discover Section"
                  }
                )
              ] }),
              /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-gray-500", children: "Only 2 articles can be featured at a time" })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "col-span-6 sm:col-span-3", children: [
              /* @__PURE__ */ jsx(
                "label",
                {
                  htmlFor: "author_id",
                  className: "block text-sm font-medium text-gray-700",
                  children: "Author"
                }
              ),
              /* @__PURE__ */ jsxs(
                "select",
                {
                  name: "author_id",
                  id: "author_id",
                  value: data.author_id,
                  onChange: (e) => setData(
                    "author_id",
                    e.target.value
                  ),
                  className: `mt-1 block w-full rounded-md border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${errors.author_id ? "border-red-300" : ""}`,
                  children: [
                    /* @__PURE__ */ jsx("option", { value: "", children: "Select an author" }),
                    authors.map((author) => /* @__PURE__ */ jsx(
                      "option",
                      {
                        value: author.id,
                        children: author.name
                      },
                      author.id
                    ))
                  ]
                }
              ),
              errors.author_id && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.author_id })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "col-span-6", children: [
              /* @__PURE__ */ jsx("label", { className: "block text-sm font-medium text-gray-700", children: "Featured Image" }),
              /* @__PURE__ */ jsx("div", { className: "mt-1", children: /* @__PURE__ */ jsx(
                DragDropImageUpload,
                {
                  onFileSelect: (file) => {
                    setData("image", file);
                    const reader = new FileReader();
                    reader.onload = (e) => setImagePreview(
                      e.target.result
                    );
                    reader.readAsDataURL(file);
                  },
                  preview: imagePreview,
                  onRemove: () => {
                    setImagePreview(null);
                    setData("image", null);
                  },
                  label: "Upload featured image"
                }
              ) }),
              errors.image && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.image })
            ] })
          ] }) })
        ] }) }),
        /* @__PURE__ */ jsx("div", { className: "bg-white px-4 py-5 shadow sm:rounded-lg sm:p-6", children: /* @__PURE__ */ jsxs("div", { className: "md:grid md:grid-cols-3 md:gap-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "md:col-span-1", children: [
            /* @__PURE__ */ jsx("h3", { className: "text-lg leading-6 font-medium text-gray-900", children: "Article Content" }),
            /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-gray-500", children: "Write the main content of your article" })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "mt-5 md:col-span-2 md:mt-0", children: /* @__PURE__ */ jsx("div", { className: "grid grid-cols-6 gap-6", children: /* @__PURE__ */ jsxs("div", { className: "col-span-6", children: [
            /* @__PURE__ */ jsx("label", { className: "mb-2 block text-sm font-medium text-gray-700", children: "Content" }),
            /* @__PURE__ */ jsx(
              TiptapEditor,
              {
                value: data.content,
                onChange: (content) => setData("content", content),
                placeholder: "Write your article content...",
                className: "mb-12"
              }
            ),
            errors.content && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.content })
          ] }) }) })
        ] }) }),
        /* @__PURE__ */ jsxs("div", { className: "flex justify-end", children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              onClick: () => router.visit("/admin/articles"),
              className: "cursor-pointer rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "submit",
              disabled: processing,
              className: "ml-3 inline-flex cursor-pointer justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none disabled:opacity-50",
              children: processing ? "Updating..." : "Update Article"
            }
          )
        ] })
      ] })
    ] })
  ] });
};
const __vite_glob_0_2 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Edit$4
}, Symbol.toStringTag, { value: "Module" }));
const Index$5 = ({ articles }) => {
  const handleDelete = (article) => {
    if (confirm("Are you sure you want to delete this article?")) {
      router.delete(`/admin/articles/${article.id}`);
    }
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Head, { title: "Articles Management" }),
    /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h1", { className: "text-2xl font-semibold text-gray-900", children: "Articles" }),
          /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-gray-600", children: "Manage your blog articles" })
        ] }),
        /* @__PURE__ */ jsxs(
          Link$1,
          {
            href: "/admin/articles/create",
            className: "inline-flex items-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none",
            children: [
              /* @__PURE__ */ jsx(PlusIcon, { className: "mr-2 h-4 w-4" }),
              "New Article"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsx("div", { className: "overflow-hidden bg-white shadow sm:rounded-md", children: articles.data && articles.data.length > 0 ? /* @__PURE__ */ jsx("ul", { className: "divide-y divide-gray-200", children: articles.data.map((article) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between px-4 py-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center", children: [
          /* @__PURE__ */ jsx("div", { className: "h-16 w-16 flex-shrink-0", children: /* @__PURE__ */ jsx(
            "img",
            {
              className: "h-16 w-16 rounded-lg object-cover",
              src: article.image,
              alt: article.title
            }
          ) }),
          /* @__PURE__ */ jsxs("div", { className: "ml-4", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center", children: [
              /* @__PURE__ */ jsx("p", { className: "truncate text-sm font-medium text-gray-900", children: article.title }),
              article.blog_tag && /* @__PURE__ */ jsx("span", { className: "ml-2 inline-flex items-center rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-800", children: article.blog_tag.name })
            ] }),
            /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-gray-500", children: article.excerpt || (typeof article.content === "string" ? article.content.replace(
              /<[^>]*>/g,
              ""
            ).substring(
              0,
              100
            ) + "..." : Array.isArray(
              article.content
            ) ? article.content.map(
              (block) => block.content
            ).join(" ").substring(
              0,
              100
            ) + "..." : "No content available") }),
            /* @__PURE__ */ jsxs("div", { className: "mt-2 flex items-center text-xs text-gray-400", children: [
              /* @__PURE__ */ jsx("span", { children: article.date }),
              article.author && /* @__PURE__ */ jsxs(Fragment, { children: [
                /* @__PURE__ */ jsx("span", { className: "mx-2", children: "•" }),
                /* @__PURE__ */ jsxs("span", { children: [
                  "by",
                  " ",
                  article.author.name
                ] })
              ] }),
              article.read_time && /* @__PURE__ */ jsxs(Fragment, { children: [
                /* @__PURE__ */ jsx("span", { className: "mx-2", children: "•" }),
                /* @__PURE__ */ jsx("span", { children: article.read_time })
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center space-x-2", children: [
          /* @__PURE__ */ jsx(
            Link$1,
            {
              href: `/blog/${article.slug}`,
              target: "_blank",
              className: "text-gray-400 hover:text-gray-600",
              title: "View Article",
              children: /* @__PURE__ */ jsx(EyeIcon, { className: "h-5 w-5" })
            }
          ),
          /* @__PURE__ */ jsx(
            Link$1,
            {
              href: `/admin/articles/${article.id}/edit`,
              className: "text-indigo-600 hover:text-indigo-900",
              title: "Edit Article",
              children: /* @__PURE__ */ jsx(PencilIcon, { className: "h-5 w-5" })
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: () => handleDelete(article),
              className: "cursor-pointer text-red-600 hover:text-red-900",
              title: "Delete Article",
              children: /* @__PURE__ */ jsx(TrashIcon, { className: "h-5 w-5" })
            }
          )
        ] })
      ] }) }, article.id)) }) : /* @__PURE__ */ jsxs("div", { className: "py-12 text-center", children: [
        /* @__PURE__ */ jsx("p", { className: "text-gray-500", children: "No articles found" }),
        /* @__PURE__ */ jsxs(
          Link$1,
          {
            href: "/admin/articles/create",
            className: "mt-4 inline-flex items-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700",
            children: [
              /* @__PURE__ */ jsx(PlusIcon, { className: "mr-2 h-4 w-4" }),
              "Create your first article"
            ]
          }
        )
      ] }) }),
      articles.links && articles.links.length > 3 && /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between border-t border-gray-200 bg-white px-4 py-3 sm:px-6", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex flex-1 justify-between sm:hidden", children: [
          articles.prev_page_url && /* @__PURE__ */ jsx(
            Link$1,
            {
              href: articles.prev_page_url,
              className: "relative inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50",
              children: "Previous"
            }
          ),
          articles.next_page_url && /* @__PURE__ */ jsx(
            Link$1,
            {
              href: articles.next_page_url,
              className: "relative ml-3 inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50",
              children: "Next"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "hidden sm:flex sm:flex-1 sm:items-center sm:justify-between", children: [
          /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsxs("p", { className: "text-sm text-gray-700", children: [
            "Showing",
            " ",
            /* @__PURE__ */ jsx("span", { className: "font-medium", children: articles.from }),
            " ",
            "to",
            " ",
            /* @__PURE__ */ jsx("span", { className: "font-medium", children: articles.to }),
            " ",
            "of",
            " ",
            /* @__PURE__ */ jsx("span", { className: "font-medium", children: articles.total }),
            " ",
            "results"
          ] }) }),
          /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("nav", { className: "relative z-0 inline-flex -space-x-px rounded-md shadow-sm", children: articles.links.map((link, index) => /* @__PURE__ */ jsx(
            Link$1,
            {
              href: link.url || "#",
              className: `relative inline-flex items-center border px-4 py-2 text-sm font-medium ${link.active ? "z-10 border-indigo-500 bg-indigo-50 text-indigo-600" : "border-gray-300 bg-white text-gray-500 hover:bg-gray-50"} ${index === 0 ? "rounded-l-md" : ""} ${index === articles.links.length - 1 ? "rounded-r-md" : ""}`,
              dangerouslySetInnerHTML: {
                __html: link.label
              }
            },
            index
          )) }) })
        ] })
      ] })
    ] })
  ] });
};
const __vite_glob_0_3 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Index$5
}, Symbol.toStringTag, { value: "Module" }));
const Create$3 = () => {
  const [imagePreview, setImagePreview] = useState(null);
  const { data, setData, post, processing, errors } = useForm({
    name: "",
    image: null
  });
  const handleSubmit = (e) => {
    e.preventDefault();
    post("/admin/authors", { forceFormData: true });
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Head, { title: "Create Author" }),
    /* @__PURE__ */ jsxs("div", { className: "px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsx("div", { className: "mb-8", children: /* @__PURE__ */ jsxs(
        Link$1,
        {
          href: "/admin/authors",
          className: "inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-700",
          children: [
            /* @__PURE__ */ jsx(ArrowLeftIcon, { className: "mr-2 h-4 w-4" }),
            "Back to Authors"
          ]
        }
      ) }),
      /* @__PURE__ */ jsxs("div", { className: "md:grid md:grid-cols-3 md:gap-6", children: [
        /* @__PURE__ */ jsx("div", { className: "md:col-span-1", children: /* @__PURE__ */ jsxs("div", { className: "px-4 sm:px-0", children: [
          /* @__PURE__ */ jsx("h3", { className: "text-lg leading-6 font-medium text-gray-900", children: "Author Information" }),
          /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-gray-600", children: "Create a new author for your articles." })
        ] }) }),
        /* @__PURE__ */ jsx("div", { className: "mt-5 md:col-span-2 md:mt-0", children: /* @__PURE__ */ jsx("form", { onSubmit: handleSubmit, children: /* @__PURE__ */ jsxs("div", { className: "shadow sm:overflow-hidden sm:rounded-md", children: [
          /* @__PURE__ */ jsx("div", { className: "space-y-6 bg-white px-4 py-5 sm:p-6", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-6 gap-6", children: [
            /* @__PURE__ */ jsxs("div", { className: "col-span-6 sm:col-span-4", children: [
              /* @__PURE__ */ jsx(
                "label",
                {
                  htmlFor: "name",
                  className: "block text-sm font-medium text-gray-700",
                  children: "Author Name"
                }
              ),
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "text",
                  name: "name",
                  id: "name",
                  value: data.name,
                  onChange: (e) => setData(
                    "name",
                    e.target.value
                  ),
                  className: "mt-1 block w-full rounded-md border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm",
                  placeholder: "Enter author name"
                }
              ),
              errors.name && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.name })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "col-span-6", children: [
              /* @__PURE__ */ jsx("label", { className: "block text-sm font-medium text-gray-700", children: "Author Image" }),
              /* @__PURE__ */ jsx("div", { className: "mt-1", children: /* @__PURE__ */ jsx(
                DragDropImageUpload,
                {
                  onFileSelect: (file) => {
                    setData("image", file);
                    const reader = new FileReader();
                    reader.onload = (e) => setImagePreview(
                      e.target.result
                    );
                    reader.readAsDataURL(
                      file
                    );
                  },
                  preview: imagePreview,
                  onRemove: () => {
                    setImagePreview(null);
                    setData("image", null);
                  },
                  label: "Upload author image",
                  description: "PNG, JPG, GIF up to 2MB"
                }
              ) }),
              errors.image && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.image })
            ] })
          ] }) }),
          /* @__PURE__ */ jsx("div", { className: "bg-gray-50 px-4 py-3 text-right sm:px-6", children: /* @__PURE__ */ jsxs("div", { className: "flex justify-end space-x-3", children: [
            /* @__PURE__ */ jsx(
              Link$1,
              {
                href: "/admin/authors",
                className: "inline-flex cursor-pointer justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsx(
              "button",
              {
                type: "submit",
                disabled: processing,
                className: "inline-flex cursor-pointer justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none disabled:opacity-50",
                children: processing ? "Creating..." : "Create Author"
              }
            )
          ] }) })
        ] }) }) })
      ] })
    ] })
  ] });
};
const __vite_glob_0_4 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Create$3
}, Symbol.toStringTag, { value: "Module" }));
const Edit$3 = ({ author }) => {
  const [imagePreview, setImagePreview] = useState(author.image);
  const { data, setData, post, processing, errors } = useForm({
    name: author.name || "",
    image: null,
    _method: "PUT"
  });
  const handleSubmit = (e) => {
    e.preventDefault();
    post(`/admin/authors/${author.id}`, { forceFormData: true });
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Head, { title: `Edit Author - ${author.name}` }),
    /* @__PURE__ */ jsxs("div", { className: "px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsx("div", { className: "mb-8", children: /* @__PURE__ */ jsxs(
        Link$1,
        {
          href: "/admin/authors",
          className: "inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-700",
          children: [
            /* @__PURE__ */ jsx(ArrowLeftIcon, { className: "mr-2 h-4 w-4" }),
            "Back to Authors"
          ]
        }
      ) }),
      /* @__PURE__ */ jsxs("div", { className: "md:grid md:grid-cols-3 md:gap-6", children: [
        /* @__PURE__ */ jsx("div", { className: "md:col-span-1", children: /* @__PURE__ */ jsxs("div", { className: "px-4 sm:px-0", children: [
          /* @__PURE__ */ jsx("h3", { className: "text-lg leading-6 font-medium text-gray-900", children: "Edit Author" }),
          /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-gray-600", children: "Update the author information." })
        ] }) }),
        /* @__PURE__ */ jsx("div", { className: "mt-5 md:col-span-2 md:mt-0", children: /* @__PURE__ */ jsx("form", { onSubmit: handleSubmit, children: /* @__PURE__ */ jsxs("div", { className: "shadow sm:overflow-hidden sm:rounded-md", children: [
          /* @__PURE__ */ jsx("div", { className: "space-y-6 bg-white px-4 py-5 sm:p-6", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-6 gap-6", children: [
            /* @__PURE__ */ jsxs("div", { className: "col-span-6 sm:col-span-4", children: [
              /* @__PURE__ */ jsx(
                "label",
                {
                  htmlFor: "name",
                  className: "block text-sm font-medium text-gray-700",
                  children: "Author Name"
                }
              ),
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "text",
                  name: "name",
                  id: "name",
                  value: data.name,
                  onChange: (e) => setData(
                    "name",
                    e.target.value
                  ),
                  className: "mt-1 block w-full rounded-md border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm",
                  placeholder: "Enter author name"
                }
              ),
              errors.name && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.name })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "col-span-6", children: [
              /* @__PURE__ */ jsx("label", { className: "block text-sm font-medium text-gray-700", children: "Author Image" }),
              /* @__PURE__ */ jsx("div", { className: "mt-1", children: /* @__PURE__ */ jsx(
                DragDropImageUpload,
                {
                  onFileSelect: (file) => {
                    setData("image", file);
                    const reader = new FileReader();
                    reader.onload = (e) => setImagePreview(
                      e.target.result
                    );
                    reader.readAsDataURL(
                      file
                    );
                  },
                  preview: imagePreview,
                  onRemove: () => {
                    setImagePreview(null);
                    setData("image", null);
                  },
                  label: "Upload author image",
                  description: "PNG, JPG, GIF up to 2MB"
                }
              ) }),
              errors.image && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.image })
            ] })
          ] }) }),
          /* @__PURE__ */ jsx("div", { className: "bg-gray-50 px-4 py-3 text-right sm:px-6", children: /* @__PURE__ */ jsxs("div", { className: "flex justify-end space-x-3", children: [
            /* @__PURE__ */ jsx(
              Link$1,
              {
                href: "/admin/authors",
                className: "inline-flex cursor-pointer justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsx(
              "button",
              {
                type: "submit",
                disabled: processing,
                className: "inline-flex cursor-pointer justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none disabled:opacity-50",
                children: processing ? "Updating..." : "Update Author"
              }
            )
          ] }) })
        ] }) }) })
      ] })
    ] })
  ] });
};
const __vite_glob_0_5 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Edit$3
}, Symbol.toStringTag, { value: "Module" }));
const Index$4 = ({ authors }) => {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [authorToDelete, setAuthorToDelete] = useState(null);
  const handleDelete = (author) => {
    setAuthorToDelete(author);
    setShowDeleteModal(true);
  };
  const confirmDelete = () => {
    if (authorToDelete) {
      router.delete(`/admin/authors/${authorToDelete.id}`, {
        onSuccess: () => {
          setShowDeleteModal(false);
          setAuthorToDelete(null);
        },
        onError: (errors) => {
          console.error("Delete error:", errors);
          setShowDeleteModal(false);
          setAuthorToDelete(null);
        }
      });
    }
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Head, { title: "Authors" }),
    /* @__PURE__ */ jsxs("div", { className: "px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxs("div", { className: "sm:flex sm:items-center", children: [
        /* @__PURE__ */ jsxs("div", { className: "sm:flex-auto", children: [
          /* @__PURE__ */ jsx("h1", { className: "text-2xl leading-6 font-semibold text-gray-900", children: "Authors" }),
          /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-gray-700", children: "Manage authors for your articles." })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "mt-4 sm:mt-0 sm:ml-16 sm:flex-none", children: /* @__PURE__ */ jsxs(
          Link$1,
          {
            href: "/admin/authors/create",
            className: "block rounded-md bg-indigo-600 px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-indigo-600",
            children: [
              /* @__PURE__ */ jsx(PlusIcon, { className: "mr-1 inline-block h-4 w-4" }),
              "Add Author"
            ]
          }
        ) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-8 flow-root", children: /* @__PURE__ */ jsx("div", { className: "-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8", children: /* @__PURE__ */ jsx("div", { className: "inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8", children: /* @__PURE__ */ jsx("div", { className: "ring-opacity-5 overflow-hidden shadow ring-1 ring-black sm:rounded-lg", children: /* @__PURE__ */ jsxs("table", { className: "min-w-full divide-y divide-gray-300", children: [
        /* @__PURE__ */ jsx("thead", { className: "bg-gray-50", children: /* @__PURE__ */ jsxs("tr", { children: [
          /* @__PURE__ */ jsx(
            "th",
            {
              scope: "col",
              className: "py-3.5 pr-3 pl-4 text-left text-sm font-semibold text-gray-900 sm:pl-6",
              children: "Author"
            }
          ),
          /* @__PURE__ */ jsx(
            "th",
            {
              scope: "col",
              className: "px-3 py-3.5 text-left text-sm font-semibold text-gray-900",
              children: "Articles"
            }
          ),
          /* @__PURE__ */ jsx(
            "th",
            {
              scope: "col",
              className: "px-3 py-3.5 text-left text-sm font-semibold text-gray-900",
              children: "Created"
            }
          ),
          /* @__PURE__ */ jsx(
            "th",
            {
              scope: "col",
              className: "relative py-3.5 pr-4 pl-3 sm:pr-6",
              children: /* @__PURE__ */ jsx("span", { className: "sr-only", children: "Actions" })
            }
          )
        ] }) }),
        /* @__PURE__ */ jsx("tbody", { className: "divide-y divide-gray-200 bg-white", children: authors.data.map((author) => /* @__PURE__ */ jsxs("tr", { children: [
          /* @__PURE__ */ jsx("td", { className: "py-4 pr-3 pl-4 text-sm whitespace-nowrap sm:pl-6", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center", children: [
            /* @__PURE__ */ jsx("div", { className: "h-10 w-10 flex-shrink-0", children: author.image ? /* @__PURE__ */ jsx(
              "img",
              {
                className: "h-10 w-10 rounded-full object-cover",
                src: author.image,
                alt: author.name
              }
            ) : /* @__PURE__ */ jsx("div", { className: "flex h-10 w-10 items-center justify-center rounded-full bg-gray-300", children: /* @__PURE__ */ jsx(UserIcon, { className: "h-6 w-6 text-gray-600" }) }) }),
            /* @__PURE__ */ jsx("div", { className: "ml-4", children: /* @__PURE__ */ jsx("div", { className: "font-medium text-gray-900", children: author.name }) })
          ] }) }),
          /* @__PURE__ */ jsxs("td", { className: "px-3 py-4 text-sm whitespace-nowrap text-gray-500", children: [
            author.articles_count,
            " ",
            "articles"
          ] }),
          /* @__PURE__ */ jsx("td", { className: "px-3 py-4 text-sm whitespace-nowrap text-gray-500", children: new Date(
            author.created_at
          ).toLocaleDateString() }),
          /* @__PURE__ */ jsx("td", { className: "relative py-4 pr-4 pl-3 text-right text-sm font-medium whitespace-nowrap sm:pr-6", children: /* @__PURE__ */ jsxs("div", { className: "flex justify-end space-x-2", children: [
            /* @__PURE__ */ jsx(
              Link$1,
              {
                href: `/admin/authors/${author.id}/edit`,
                className: "text-indigo-600 hover:text-indigo-900",
                children: /* @__PURE__ */ jsx(PencilIcon, { className: "h-4 w-4" })
              }
            ),
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => handleDelete(
                  author
                ),
                className: "cursor-pointer text-red-600 hover:text-red-900",
                disabled: author.articles_count > 0,
                children: /* @__PURE__ */ jsx(TrashIcon, { className: "h-4 w-4" })
              }
            )
          ] }) })
        ] }, author.id)) })
      ] }) }) }) }) }),
      authors.links && /* @__PURE__ */ jsxs("div", { className: "mt-6 flex items-center justify-between", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex flex-1 justify-between sm:hidden", children: [
          authors.prev_page_url && /* @__PURE__ */ jsx(
            Link$1,
            {
              href: authors.prev_page_url,
              className: "relative inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50",
              children: "Previous"
            }
          ),
          authors.next_page_url && /* @__PURE__ */ jsx(
            Link$1,
            {
              href: authors.next_page_url,
              className: "relative ml-3 inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50",
              children: "Next"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "hidden sm:flex sm:flex-1 sm:items-center sm:justify-between", children: [
          /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsxs("p", { className: "text-sm text-gray-700", children: [
            "Showing",
            " ",
            /* @__PURE__ */ jsx("span", { className: "font-medium", children: authors.from }),
            " ",
            "to",
            " ",
            /* @__PURE__ */ jsx("span", { className: "font-medium", children: authors.to }),
            " ",
            "of",
            " ",
            /* @__PURE__ */ jsx("span", { className: "font-medium", children: authors.total }),
            " ",
            "results"
          ] }) }),
          /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx(
            "nav",
            {
              className: "isolate inline-flex -space-x-px rounded-md shadow-sm",
              "aria-label": "Pagination",
              children: authors.links.map((link, index) => /* @__PURE__ */ jsx(
                Link$1,
                {
                  href: link.url || "#",
                  className: `relative inline-flex items-center px-4 py-2 text-sm font-semibold ${link.active ? "z-10 bg-indigo-600 text-white focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-indigo-600" : "text-gray-900 ring-1 ring-gray-300 ring-inset hover:bg-gray-50 focus:outline-offset-0"} ${index === 0 ? "rounded-l-md" : index === authors.links.length - 1 ? "rounded-r-md" : ""}`,
                  dangerouslySetInnerHTML: {
                    __html: link.label
                  }
                },
                index
              ))
            }
          ) })
        ] })
      ] })
    ] }),
    showDeleteModal && /* @__PURE__ */ jsx("div", { className: "fixed inset-0 z-50 overflow-y-auto", children: /* @__PURE__ */ jsxs("div", { className: "flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0", children: [
      /* @__PURE__ */ jsx("div", { className: "bg-opacity-75 fixed inset-0 bg-gray-500 transition-opacity" }),
      /* @__PURE__ */ jsxs("div", { className: "relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg", children: [
        /* @__PURE__ */ jsx("div", { className: "bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4", children: /* @__PURE__ */ jsxs("div", { className: "sm:flex sm:items-start", children: [
          /* @__PURE__ */ jsx("div", { className: "mx-auto flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-red-100 sm:mx-0 sm:h-10 sm:w-10", children: /* @__PURE__ */ jsx(TrashIcon, { className: "h-6 w-6 text-red-600" }) }),
          /* @__PURE__ */ jsxs("div", { className: "mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left", children: [
            /* @__PURE__ */ jsx("h3", { className: "text-base leading-6 font-semibold text-gray-900", children: "Delete Author" }),
            /* @__PURE__ */ jsx("div", { className: "mt-2", children: /* @__PURE__ */ jsxs("p", { className: "text-sm text-gray-500", children: [
              'Are you sure you want to delete "',
              authorToDelete?.name,
              '"? This action cannot be undone.'
            ] }) })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxs("div", { className: "bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6", children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: "inline-flex w-full justify-center rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-red-500 sm:ml-3 sm:w-auto",
              onClick: confirmDelete,
              children: "Delete"
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: "mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-gray-300 ring-inset hover:bg-gray-50 sm:mt-0 sm:w-auto",
              onClick: () => setShowDeleteModal(false),
              children: "Cancel"
            }
          )
        ] })
      ] })
    ] }) })
  ] });
};
const __vite_glob_0_6 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Index$4
}, Symbol.toStringTag, { value: "Module" }));
const Create$2 = () => {
  const { data, setData, post, processing, errors } = useForm({
    name: "",
    color: "#3B82F6",
    description: "",
    is_active: true
  });
  const handleSubmit = (e) => {
    e.preventDefault();
    post("/admin/blog-tags");
  };
  const colorPresets = [
    "#3B82F6",
    // Blue
    "#EF4444",
    // Red
    "#10B981",
    // Green
    "#F59E0B",
    // Yellow
    "#8B5CF6",
    // Purple
    "#EC4899",
    // Pink
    "#06B6D4",
    // Cyan
    "#84CC16",
    // Lime
    "#F97316",
    // Orange
    "#6B7280"
    // Gray
  ];
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Head, { title: "Create Blog Tag" }),
    /* @__PURE__ */ jsx("div", { className: "min-h-screen bg-gray-50 py-6", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-3xl px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsx("div", { className: "mb-8", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center", children: [
        /* @__PURE__ */ jsx(
          "button",
          {
            onClick: () => router.visit("/admin/blog-tags"),
            className: "mr-4 p-2 text-gray-400 hover:text-gray-600",
            children: /* @__PURE__ */ jsx(ArrowLeftIcon, { className: "h-5 w-5" })
          }
        ),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h1", { className: "text-2xl font-semibold text-gray-900", children: "Create Blog Tag" }),
          /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-gray-600", children: "Create a new tag for organizing blog articles" })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [
        /* @__PURE__ */ jsx("div", { className: "bg-white px-4 py-5 shadow sm:rounded-lg sm:p-6", children: /* @__PURE__ */ jsxs("div", { className: "md:grid md:grid-cols-3 md:gap-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "md:col-span-1", children: [
            /* @__PURE__ */ jsx("h3", { className: "text-lg leading-6 font-medium text-gray-900", children: "Tag Information" }),
            /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-gray-500", children: "Basic information about the blog tag" })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "mt-5 md:col-span-2 md:mt-0", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-6 gap-6", children: [
            /* @__PURE__ */ jsxs("div", { className: "col-span-6", children: [
              /* @__PURE__ */ jsx(
                "label",
                {
                  htmlFor: "name",
                  className: "block text-sm font-medium text-gray-700",
                  children: "Name"
                }
              ),
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "text",
                  name: "name",
                  id: "name",
                  value: data.name,
                  onChange: (e) => setData(
                    "name",
                    e.target.value
                  ),
                  className: "mt-1 block w-full rounded-md border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm",
                  placeholder: "e.g., Technology, Design, Business"
                }
              ),
              errors.name && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.name })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "col-span-6", children: [
              /* @__PURE__ */ jsx(
                "label",
                {
                  htmlFor: "description",
                  className: "block text-sm font-medium text-gray-700",
                  children: "Description (Optional)"
                }
              ),
              /* @__PURE__ */ jsx(
                "textarea",
                {
                  id: "description",
                  name: "description",
                  rows: 3,
                  value: data.description,
                  onChange: (e) => setData(
                    "description",
                    e.target.value
                  ),
                  className: "mt-1 block w-full rounded-md border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm",
                  placeholder: "Brief description of what this tag represents"
                }
              ),
              errors.description && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.description })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "col-span-6", children: [
              /* @__PURE__ */ jsx("label", { className: "block text-sm font-medium text-gray-700", children: "Color" }),
              /* @__PURE__ */ jsxs("div", { className: "mt-2", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center space-x-3", children: [
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      type: "color",
                      value: data.color,
                      onChange: (e) => setData(
                        "color",
                        e.target.value
                      ),
                      className: "h-10 w-16 rounded-md border border-gray-300"
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      type: "text",
                      value: data.color,
                      onChange: (e) => setData(
                        "color",
                        e.target.value
                      ),
                      className: "block w-24 rounded-md border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm",
                      placeholder: "#3B82F6"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsx("div", { className: "mt-3 flex flex-wrap gap-2", children: colorPresets.map(
                  (color) => /* @__PURE__ */ jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setData(
                        "color",
                        color
                      ),
                      className: `h-8 w-8 rounded-full border-2 ${data.color === color ? "border-gray-900" : "border-gray-300"}`,
                      style: {
                        backgroundColor: color
                      }
                    },
                    color
                  )
                ) })
              ] }),
              errors.color && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.color })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "col-span-6", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center", children: [
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    id: "is_active",
                    name: "is_active",
                    type: "checkbox",
                    checked: data.is_active,
                    onChange: (e) => setData(
                      "is_active",
                      e.target.checked
                    ),
                    className: "h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                  }
                ),
                /* @__PURE__ */ jsx(
                  "label",
                  {
                    htmlFor: "is_active",
                    className: "ml-2 block text-sm text-gray-900",
                    children: "Active"
                  }
                )
              ] }),
              /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-gray-500", children: "Only active tags will be available for selection" })
            ] })
          ] }) })
        ] }) }),
        /* @__PURE__ */ jsxs("div", { className: "flex justify-end", children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              onClick: () => router.visit("/admin/blog-tags"),
              className: "cursor-pointer mr-3 rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "submit",
              disabled: processing,
              className: "inline-flex cursor-pointer justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none disabled:opacity-50",
              children: processing ? "Creating..." : "Create Tag"
            }
          )
        ] })
      ] })
    ] }) })
  ] });
};
const __vite_glob_0_7 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Create$2
}, Symbol.toStringTag, { value: "Module" }));
const Edit$2 = ({ tag }) => {
  const { data, setData, post, processing, errors } = useForm({
    name: tag.name || "",
    color: tag.color || "#3B82F6",
    description: tag.description || "",
    is_active: tag.is_active ?? true,
    _method: "PUT"
  });
  const handleSubmit = (e) => {
    e.preventDefault();
    post(`/admin/blog-tags/${tag.id}`);
  };
  const colorPresets = [
    "#3B82F6",
    // Blue
    "#EF4444",
    // Red
    "#10B981",
    // Green
    "#F59E0B",
    // Yellow
    "#8B5CF6",
    // Purple
    "#EC4899",
    // Pink
    "#06B6D4",
    // Cyan
    "#84CC16",
    // Lime
    "#F97316",
    // Orange
    "#6B7280"
    // Gray
  ];
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Head, { title: `Edit Tag - ${tag.name}` }),
    /* @__PURE__ */ jsx("div", { className: "min-h-screen bg-gray-50 py-6", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-3xl px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsx("div", { className: "mb-8", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center", children: [
        /* @__PURE__ */ jsx(
          "button",
          {
            onClick: () => router.visit("/admin/blog-tags"),
            className: "mr-4 p-2 text-gray-400 hover:text-gray-600",
            children: /* @__PURE__ */ jsx(ArrowLeftIcon, { className: "h-5 w-5" })
          }
        ),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h1", { className: "text-2xl font-semibold text-gray-900", children: "Edit Blog Tag" }),
          /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-gray-600", children: "Update the blog tag information" })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [
        /* @__PURE__ */ jsx("div", { className: "bg-white px-4 py-5 shadow sm:rounded-lg sm:p-6", children: /* @__PURE__ */ jsxs("div", { className: "md:grid md:grid-cols-3 md:gap-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "md:col-span-1", children: [
            /* @__PURE__ */ jsx("h3", { className: "text-lg leading-6 font-medium text-gray-900", children: "Tag Information" }),
            /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-gray-500", children: "Basic information about the blog tag" })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "mt-5 md:col-span-2 md:mt-0", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-6 gap-6", children: [
            /* @__PURE__ */ jsxs("div", { className: "col-span-6", children: [
              /* @__PURE__ */ jsx(
                "label",
                {
                  htmlFor: "name",
                  className: "block text-sm font-medium text-gray-700",
                  children: "Name"
                }
              ),
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "text",
                  name: "name",
                  id: "name",
                  value: data.name,
                  onChange: (e) => setData(
                    "name",
                    e.target.value
                  ),
                  className: "mt-1 block w-full rounded-md border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm",
                  placeholder: "e.g., Technology, Design, Business"
                }
              ),
              errors.name && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.name })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "col-span-6", children: [
              /* @__PURE__ */ jsx(
                "label",
                {
                  htmlFor: "description",
                  className: "block text-sm font-medium text-gray-700",
                  children: "Description (Optional)"
                }
              ),
              /* @__PURE__ */ jsx(
                "textarea",
                {
                  id: "description",
                  name: "description",
                  rows: 3,
                  value: data.description,
                  onChange: (e) => setData(
                    "description",
                    e.target.value
                  ),
                  className: "mt-1 block w-full rounded-md border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm",
                  placeholder: "Brief description of what this tag represents"
                }
              ),
              errors.description && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.description })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "col-span-6", children: [
              /* @__PURE__ */ jsx("label", { className: "block text-sm font-medium text-gray-700", children: "Color" }),
              /* @__PURE__ */ jsxs("div", { className: "mt-2", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center space-x-3", children: [
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      type: "color",
                      value: data.color,
                      onChange: (e) => setData(
                        "color",
                        e.target.value
                      ),
                      className: "h-10 w-16 rounded-md border border-gray-300"
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      type: "text",
                      value: data.color,
                      onChange: (e) => setData(
                        "color",
                        e.target.value
                      ),
                      className: "block w-24 rounded-md border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm",
                      placeholder: "#3B82F6"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsx("div", { className: "mt-3 flex flex-wrap gap-2", children: colorPresets.map(
                  (color) => /* @__PURE__ */ jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setData(
                        "color",
                        color
                      ),
                      className: `h-8 w-8 rounded-full border-2 ${data.color === color ? "border-gray-900" : "border-gray-300"}`,
                      style: {
                        backgroundColor: color
                      }
                    },
                    color
                  )
                ) })
              ] }),
              errors.color && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.color })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "col-span-6", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center", children: [
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    id: "is_active",
                    name: "is_active",
                    type: "checkbox",
                    checked: data.is_active,
                    onChange: (e) => setData(
                      "is_active",
                      e.target.checked
                    ),
                    className: "h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                  }
                ),
                /* @__PURE__ */ jsx(
                  "label",
                  {
                    htmlFor: "is_active",
                    className: "ml-2 block text-sm text-gray-900",
                    children: "Active"
                  }
                )
              ] }),
              /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-gray-500", children: "Only active tags will be available for selection" })
            ] })
          ] }) })
        ] }) }),
        /* @__PURE__ */ jsxs("div", { className: "flex justify-end", children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              onClick: () => router.visit("/admin/blog-tags"),
              className: "mr-3 cursor-pointer rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "submit",
              disabled: processing,
              className: "inline-flex cursor-pointer justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none disabled:opacity-50",
              children: processing ? "Updating..." : "Update Tag"
            }
          )
        ] })
      ] })
    ] }) })
  ] });
};
const __vite_glob_0_8 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Edit$2
}, Symbol.toStringTag, { value: "Module" }));
const Index$3 = ({ tags }) => {
  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this tag?")) {
      router.delete(`/admin/blog-tags/${id}`);
    }
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Head, { title: "Blog Tags" }),
    /* @__PURE__ */ jsx("div", { className: "min-h-screen bg-gray-50 py-6", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsx("div", { className: "mb-8", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h1", { className: "text-3xl font-bold text-gray-900", children: "Blog Tags" }),
          /* @__PURE__ */ jsx("p", { className: "mt-2 text-gray-600", children: "Manage tags for your blog articles" })
        ] }),
        /* @__PURE__ */ jsxs(
          Link$1,
          {
            href: "/admin/blog-tags/create",
            className: "inline-flex items-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none",
            children: [
              /* @__PURE__ */ jsx(PlusIcon, { className: "mr-2 h-4 w-4" }),
              "Create Tag"
            ]
          }
        )
      ] }) }),
      /* @__PURE__ */ jsxs("div", { className: "overflow-hidden bg-white shadow sm:rounded-md", children: [
        /* @__PURE__ */ jsx("ul", { className: "divide-y divide-gray-200", children: tags.data.map((tag) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between px-4 py-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center", children: [
            /* @__PURE__ */ jsx(
              "div",
              {
                className: "h-4 w-4 flex-shrink-0 rounded-full",
                style: {
                  backgroundColor: tag.color
                }
              }
            ),
            /* @__PURE__ */ jsxs("div", { className: "ml-4", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center", children: [
                /* @__PURE__ */ jsx("h3", { className: "text-sm font-medium text-gray-900", children: tag.name }),
                !tag.is_active && /* @__PURE__ */ jsx("span", { className: "ml-2 inline-flex items-center rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-800", children: "Inactive" })
              ] }),
              tag.description && /* @__PURE__ */ jsx("p", { className: "text-sm text-gray-500", children: tag.description }),
              /* @__PURE__ */ jsxs("p", { className: "text-xs text-gray-400", children: [
                "Slug: ",
                tag.slug
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center space-x-2", children: [
            /* @__PURE__ */ jsx(
              Link$1,
              {
                href: `/admin/blog-tags/${tag.id}/edit`,
                className: "text-indigo-600 hover:text-indigo-900",
                children: /* @__PURE__ */ jsx(PencilIcon, { className: "h-4 w-4" })
              }
            ),
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => handleDelete(tag.id),
                className: "cursor-pointer text-red-600 hover:text-red-900",
                children: /* @__PURE__ */ jsx(TrashIcon, { className: "h-4 w-4" })
              }
            )
          ] })
        ] }) }, tag.id)) }),
        tags.data.length === 0 && /* @__PURE__ */ jsxs("div", { className: "py-12 text-center", children: [
          /* @__PURE__ */ jsx(TagIcon, { className: "mx-auto h-12 w-12 text-gray-400" }),
          /* @__PURE__ */ jsx("h3", { className: "mt-2 text-sm font-medium text-gray-900", children: "No tags" }),
          /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-gray-500", children: "Get started by creating a new blog tag." }),
          /* @__PURE__ */ jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsxs(
            Link$1,
            {
              href: "/admin/blog-tags/create",
              className: "inline-flex items-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none",
              children: [
                /* @__PURE__ */ jsx(PlusIcon, { className: "mr-2 h-4 w-4" }),
                "Create Tag"
              ]
            }
          ) })
        ] })
      ] }),
      tags.links && tags.links.length > 3 && /* @__PURE__ */ jsx("div", { className: "mt-6 flex justify-center", children: /* @__PURE__ */ jsx("nav", { className: "flex space-x-2", children: tags.links.map((link, index) => /* @__PURE__ */ jsx(
        Link$1,
        {
          href: link.url || "#",
          className: `rounded-md px-3 py-2 text-sm ${link.active ? "bg-indigo-600 text-white" : "bg-white text-gray-700 hover:bg-gray-50"} ${!link.url ? "cursor-not-allowed opacity-50" : ""}`,
          dangerouslySetInnerHTML: {
            __html: link.label
          }
        },
        index
      )) }) })
    ] }) })
  ] });
};
const __vite_glob_0_9 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Index$3
}, Symbol.toStringTag, { value: "Module" }));
const Create$1 = ({ portfolioTags = [] }) => {
  const [logoPreview, setLogoPreview] = useState(null);
  const [imagePreviews, setImagePreviews] = useState([]);
  const { data, setData, post, processing, errors } = useForm({
    title: "",
    company_name: "",
    portfolio_tag_id: "",
    logo: null,
    images: [],
    is_published: true
  });
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submission started");
    console.log("Form data:", data);
    console.log("Images count:", data.images?.length || 0);
    console.log("Logo:", data.logo ? "Present" : "Not present");
    if (!data.title.trim()) {
      console.error("Title is required");
      return;
    }
    if (!data.company_name.trim()) {
      console.error("Company name is required");
      return;
    }
    if (!data.images || data.images.length === 0) {
      console.error("At least one image is required");
      alert(
        "Please upload at least one project image before submitting."
      );
      return;
    }
    const maxSize = 2048 * 1024;
    const oversizedImages = [];
    data.images.forEach((image, index) => {
      if (image.size > maxSize) {
        oversizedImages.push({
          index: index + 1,
          name: image.name,
          size: Math.round(image.size / 1024 / 1024 * 100) / 100
          // Size in MB
        });
      }
    });
    if (oversizedImages.length > 0) {
      const errorMessage = oversizedImages.map((img) => `Image ${img.index} (${img.name}): ${img.size}MB`).join("\n");
      alert(
        `The following images exceed the 2MB limit:

${errorMessage}

Please resize or replace these images.`
      );
      return;
    }
    console.log("Submitting to /admin/cases with forceFormData: true");
    post("/admin/cases", data, {
      forceFormData: true,
      onSuccess: (response) => {
        console.log("Success:", response);
      },
      onError: (errors2) => {
        console.error("Validation errors:", errors2);
        const imageErrors = Object.keys(errors2).filter(
          (key) => key.startsWith("images.")
        );
        if (imageErrors.length > 0) {
          console.error(
            "Individual image errors found:",
            imageErrors.map((key) => `${key}: ${errors2[key]}`)
          );
        }
      },
      onFinish: () => {
        console.log("Request finished");
      }
    });
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Head, { title: "Create Case" }),
    /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center", children: [
        /* @__PURE__ */ jsx(
          "button",
          {
            onClick: () => router.visit("/admin/cases"),
            className: "mr-4 p-2 text-gray-400 hover:text-gray-600",
            children: /* @__PURE__ */ jsx(ArrowLeftIcon, { className: "h-5 w-5" })
          }
        ),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h1", { className: "text-2xl font-semibold text-gray-900", children: "Create Case" }),
          /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-gray-600", children: "Add a new portfolio case" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [
        /* @__PURE__ */ jsx("div", { className: "bg-white px-4 py-5 shadow sm:rounded-lg sm:p-6", children: /* @__PURE__ */ jsxs("div", { className: "md:grid md:grid-cols-3 md:gap-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "md:col-span-1", children: [
            /* @__PURE__ */ jsx("h3", { className: "text-lg leading-6 font-medium text-gray-900", children: "Case Information" }),
            /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-gray-500", children: "Basic information about the case" })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "mt-5 md:col-span-2 md:mt-0", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-6 gap-6", children: [
            /* @__PURE__ */ jsxs("div", { className: "col-span-6", children: [
              /* @__PURE__ */ jsx(
                "label",
                {
                  htmlFor: "title",
                  className: "block text-sm font-medium text-gray-700",
                  children: "Project Title"
                }
              ),
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "text",
                  name: "title",
                  id: "title",
                  value: data.title,
                  onChange: (e) => setData("title", e.target.value),
                  className: `mt-1 block w-full rounded-md border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${errors.title ? "border-red-300" : ""}`
                }
              ),
              errors.title && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.title })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "col-span-6", children: [
              /* @__PURE__ */ jsx(
                "label",
                {
                  htmlFor: "company_name",
                  className: "block text-sm font-medium text-gray-700",
                  children: "Company Name"
                }
              ),
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "text",
                  name: "company_name",
                  id: "company_name",
                  value: data.company_name,
                  onChange: (e) => setData(
                    "company_name",
                    e.target.value
                  ),
                  className: `mt-1 block w-full rounded-md border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${errors.company_name ? "border-red-300" : ""}`
                }
              ),
              errors.company_name && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.company_name })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "col-span-6 sm:col-span-3", children: [
              /* @__PURE__ */ jsx(
                "label",
                {
                  htmlFor: "portfolio_tag_id",
                  className: "block text-sm font-medium text-gray-700",
                  children: "Portfolio Tag"
                }
              ),
              /* @__PURE__ */ jsxs(
                "select",
                {
                  name: "portfolio_tag_id",
                  id: "portfolio_tag_id",
                  value: data.portfolio_tag_id,
                  onChange: (e) => setData(
                    "portfolio_tag_id",
                    e.target.value
                  ),
                  className: `mt-1 block w-full rounded-md border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${errors.portfolio_tag_id ? "border-red-300" : ""}`,
                  children: [
                    /* @__PURE__ */ jsx("option", { value: "", children: "Select a tag" }),
                    portfolioTags.map((tag) => /* @__PURE__ */ jsx(
                      "option",
                      {
                        value: tag.id,
                        children: tag.name
                      },
                      tag.id
                    ))
                  ]
                }
              ),
              errors.portfolio_tag_id && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.portfolio_tag_id })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "col-span-6", children: [
              /* @__PURE__ */ jsx("label", { className: "block text-sm font-medium text-gray-700", children: "Company Logo" }),
              /* @__PURE__ */ jsx("div", { className: "mt-1", children: /* @__PURE__ */ jsx(
                DragDropImageUpload,
                {
                  onFileSelect: (file) => {
                    setData("logo", file);
                    const reader = new FileReader();
                    reader.onload = (e) => setLogoPreview(
                      e.target.result
                    );
                    reader.readAsDataURL(file);
                  },
                  preview: logoPreview,
                  onRemove: () => {
                    setLogoPreview(null);
                    setData("logo", null);
                  },
                  label: "Upload company logo",
                  description: "PNG, JPG, GIF up to 2MB"
                }
              ) }),
              errors.logo && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.logo })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "col-span-6", children: [
              /* @__PURE__ */ jsx("label", { className: "block text-sm font-medium text-gray-700", children: "Project Images" }),
              /* @__PURE__ */ jsx("div", { className: "mt-1", children: /* @__PURE__ */ jsx(
                DragDropImageUpload,
                {
                  onFileSelect: (files) => {
                    const fileArray = Array.isArray(files) ? files : [files];
                    setData("images", [
                      ...data.images || [],
                      ...fileArray
                    ]);
                    fileArray.forEach(
                      (file) => {
                        const reader = new FileReader();
                        reader.onload = (e) => {
                          setImagePreviews(
                            (prev) => [
                              ...prev,
                              e.target.result
                            ]
                          );
                        };
                        reader.readAsDataURL(
                          file
                        );
                      }
                    );
                  },
                  onInsert: (files, insertIndex) => {
                    const fileArray = Array.isArray(files) ? files : [files];
                    const newImages = [
                      ...data.images || []
                    ];
                    newImages.splice(
                      insertIndex,
                      0,
                      ...fileArray
                    );
                    setData(
                      "images",
                      newImages
                    );
                    fileArray.forEach(
                      (file, fileIndex) => {
                        const reader = new FileReader();
                        reader.onload = (e) => {
                          setImagePreviews(
                            (prev) => {
                              const newPreviews = [
                                ...prev
                              ];
                              newPreviews.splice(
                                insertIndex + fileIndex,
                                0,
                                e.target.result
                              );
                              return newPreviews;
                            }
                          );
                        };
                        reader.readAsDataURL(
                          file
                        );
                      }
                    );
                  },
                  preview: imagePreviews,
                  onRemove: (index) => {
                    const newImages = [
                      ...data.images || []
                    ];
                    const newPreviews = [
                      ...imagePreviews
                    ];
                    newImages.splice(index, 1);
                    newPreviews.splice(
                      index,
                      1
                    );
                    setData(
                      "images",
                      newImages
                    );
                    setImagePreviews(
                      newPreviews
                    );
                  },
                  onReorder: (fromIndex, toIndex) => {
                    const newImages = [
                      ...data.images || []
                    ];
                    const newPreviews = [
                      ...imagePreviews
                    ];
                    const [movedImage] = newImages.splice(
                      fromIndex,
                      1
                    );
                    const [movedPreview] = newPreviews.splice(
                      fromIndex,
                      1
                    );
                    newImages.splice(
                      toIndex,
                      0,
                      movedImage
                    );
                    newPreviews.splice(
                      toIndex,
                      0,
                      movedPreview
                    );
                    setData(
                      "images",
                      newImages
                    );
                    setImagePreviews(
                      newPreviews
                    );
                  },
                  multiple: true,
                  label: "Upload project images",
                  description: "PNG, JPG, GIF up to 2MB each. Drag to reorder."
                }
              ) }),
              errors.images && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.images }),
              Object.keys(errors).filter(
                (key) => key.startsWith("images.")
              ).map((key) => {
                const imageIndex = key.split(".")[1];
                return /* @__PURE__ */ jsxs(
                  "p",
                  {
                    className: "mt-1 text-sm text-red-600",
                    children: [
                      /* @__PURE__ */ jsxs("strong", { children: [
                        "Image",
                        " ",
                        parseInt(
                          imageIndex
                        ) + 1,
                        ":"
                      ] }),
                      " ",
                      errors[key]
                    ]
                  },
                  key
                );
              })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "col-span-6", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center", children: [
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    id: "is_published",
                    name: "is_published",
                    type: "checkbox",
                    checked: data.is_published,
                    onChange: (e) => setData(
                      "is_published",
                      e.target.checked
                    ),
                    className: `h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 ${errors.is_published ? "border-red-300" : ""}`
                  }
                ),
                /* @__PURE__ */ jsx(
                  "label",
                  {
                    htmlFor: "is_published",
                    className: "ml-2 block text-sm text-gray-900",
                    children: "Published"
                  }
                )
              ] }),
              errors.is_published && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.is_published })
            ] })
          ] }) })
        ] }) }),
        /* @__PURE__ */ jsxs("div", { className: "flex justify-end", children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              onClick: () => router.visit("/admin/cases"),
              className: "cursor-pointer rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "submit",
              disabled: processing,
              className: "ml-3 inline-flex cursor-pointer justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none disabled:opacity-50",
              children: processing ? "Creating..." : "Create Case"
            }
          )
        ] })
      ] })
    ] })
  ] });
};
const __vite_glob_0_10 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Create$1
}, Symbol.toStringTag, { value: "Module" }));
const Edit$1 = ({ case: portfolioCase, portfolioTags = [] }) => {
  const [logoPreview, setLogoPreview] = useState(portfolioCase.logo);
  const [imagePreviews, setImagePreviews] = useState(
    portfolioCase.images || []
  );
  const { data, setData, post, processing, errors } = useForm({
    title: portfolioCase.title || "",
    company_name: portfolioCase.company_name || "",
    portfolio_tag_id: portfolioCase.portfolio_tag_id || "",
    logo: null,
    images: [],
    existing_images: portfolioCase.images || [],
    is_published: portfolioCase.is_published ?? true,
    _method: "PUT"
  });
  const handleSubmit = (e) => {
    e.preventDefault();
    if (data.images && data.images.length > 0) {
      const maxSize = 2048 * 1024;
      const oversizedImages = [];
      data.images.forEach((image, index) => {
        if (image.size > maxSize) {
          oversizedImages.push({
            index: index + 1,
            name: image.name,
            size: Math.round(image.size / 1024 / 1024 * 100) / 100
            // Size in MB
          });
        }
      });
      if (oversizedImages.length > 0) {
        const errorMessage = oversizedImages.map(
          (img) => `New Image ${img.index} (${img.name}): ${img.size}MB`
        ).join("\n");
        alert(
          `The following new images exceed the 2MB limit:

${errorMessage}

Please resize or replace these images.`
        );
        return;
      }
    }
    post(`/admin/cases/${portfolioCase.slug}`, data, {
      forceFormData: true,
      onError: (errors2) => {
        console.error("Validation errors:", errors2);
        const imageErrors = Object.keys(errors2).filter(
          (key) => key.startsWith("images.")
        );
        if (imageErrors.length > 0) {
          console.error(
            "Individual image errors found:",
            imageErrors.map((key) => `${key}: ${errors2[key]}`)
          );
        }
      }
    });
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Head, { title: `Edit Case - ${portfolioCase.title}` }),
    /* @__PURE__ */ jsx("div", { className: "min-h-screen bg-gray-50 py-6", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxs("div", { className: "mb-8", children: [
        /* @__PURE__ */ jsx("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ jsx("div", { className: "flex items-center space-x-4", children: /* @__PURE__ */ jsxs(
          "button",
          {
            onClick: () => router.visit("/admin/cases"),
            className: "flex items-center text-gray-600 hover:text-gray-900",
            children: [
              /* @__PURE__ */ jsx(ArrowLeftIcon, { className: "mr-2 h-5 w-5" }),
              "Back to Cases"
            ]
          }
        ) }) }),
        /* @__PURE__ */ jsxs("div", { className: "mt-4", children: [
          /* @__PURE__ */ jsx("h1", { className: "text-3xl font-bold text-gray-900", children: "Edit Case" }),
          /* @__PURE__ */ jsx("p", { className: "mt-2 text-gray-600", children: "Update the portfolio case information and images." })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [
        /* @__PURE__ */ jsx("div", { className: "bg-white px-4 py-5 shadow sm:rounded-lg sm:p-6", children: /* @__PURE__ */ jsxs("div", { className: "md:grid md:grid-cols-3 md:gap-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "md:col-span-1", children: [
            /* @__PURE__ */ jsx("h3", { className: "text-lg leading-6 font-medium text-gray-900", children: "Case Information" }),
            /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-gray-500", children: "Basic information about the portfolio case" })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "mt-5 md:col-span-2 md:mt-0", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-6 gap-6", children: [
            /* @__PURE__ */ jsxs("div", { className: "col-span-6", children: [
              /* @__PURE__ */ jsx(
                "label",
                {
                  htmlFor: "title",
                  className: "block text-sm font-medium text-gray-700",
                  children: "Title"
                }
              ),
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "text",
                  name: "title",
                  id: "title",
                  value: data.title,
                  onChange: (e) => setData(
                    "title",
                    e.target.value
                  ),
                  className: `mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${errors.title ? "border-red-300" : ""}`
                }
              ),
              errors.title && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.title })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "col-span-6", children: [
              /* @__PURE__ */ jsx(
                "label",
                {
                  htmlFor: "company_name",
                  className: "block text-sm font-medium text-gray-700",
                  children: "Company Name"
                }
              ),
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "text",
                  name: "company_name",
                  id: "company_name",
                  value: data.company_name,
                  onChange: (e) => setData(
                    "company_name",
                    e.target.value
                  ),
                  className: `mt-1 block w-full rounded-md border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${errors.company_name ? "border-red-300" : ""}`
                }
              ),
              errors.company_name && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.company_name })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "col-span-6 sm:col-span-3", children: [
              /* @__PURE__ */ jsx(
                "label",
                {
                  htmlFor: "portfolio_tag_id",
                  className: "block text-sm font-medium text-gray-700",
                  children: "Portfolio Tag"
                }
              ),
              /* @__PURE__ */ jsxs(
                "select",
                {
                  name: "portfolio_tag_id",
                  id: "portfolio_tag_id",
                  value: data.portfolio_tag_id,
                  onChange: (e) => setData(
                    "portfolio_tag_id",
                    e.target.value
                  ),
                  className: `mt-1 block w-full rounded-md border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${errors.portfolio_tag_id ? "border-red-300" : ""}`,
                  children: [
                    /* @__PURE__ */ jsx("option", { value: "", children: "Select a tag" }),
                    portfolioTags.map((tag) => /* @__PURE__ */ jsx(
                      "option",
                      {
                        value: tag.id,
                        children: tag.name
                      },
                      tag.id
                    ))
                  ]
                }
              ),
              errors.portfolio_tag_id && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.portfolio_tag_id })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "col-span-6", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center", children: [
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    id: "is_published",
                    name: "is_published",
                    type: "checkbox",
                    checked: data.is_published,
                    onChange: (e) => setData(
                      "is_published",
                      e.target.checked
                    ),
                    className: `h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 ${errors.is_published ? "border-red-300" : ""}`
                  }
                ),
                /* @__PURE__ */ jsx(
                  "label",
                  {
                    htmlFor: "is_published",
                    className: "ml-2 block text-sm text-gray-900",
                    children: "Published"
                  }
                )
              ] }),
              errors.is_published && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.is_published })
            ] })
          ] }) })
        ] }) }),
        /* @__PURE__ */ jsx("div", { className: "bg-white px-4 py-5 shadow sm:rounded-lg sm:p-6", children: /* @__PURE__ */ jsxs("div", { className: "md:grid md:grid-cols-3 md:gap-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "md:col-span-1", children: [
            /* @__PURE__ */ jsx("h3", { className: "text-lg leading-6 font-medium text-gray-900", children: "Company Logo" }),
            /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-gray-500", children: "Upload the company logo for this case" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "mt-5 md:col-span-2 md:mt-0", children: [
            /* @__PURE__ */ jsx(
              DragDropImageUpload,
              {
                onFileSelect: (file) => {
                  setData("logo", file);
                  const reader = new FileReader();
                  reader.onload = (e) => setLogoPreview(e.target.result);
                  reader.readAsDataURL(file);
                },
                preview: logoPreview,
                onRemove: () => {
                  setLogoPreview(null);
                  setData("logo", null);
                },
                label: "Upload company logo",
                description: "PNG, JPG, GIF up to 2MB"
              }
            ),
            errors.logo && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.logo })
          ] })
        ] }) }),
        /* @__PURE__ */ jsx("div", { className: "bg-white px-4 py-5 shadow sm:rounded-lg sm:p-6", children: /* @__PURE__ */ jsxs("div", { className: "md:grid md:grid-cols-3 md:gap-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "md:col-span-1", children: [
            /* @__PURE__ */ jsx("h3", { className: "text-lg leading-6 font-medium text-gray-900", children: "Portfolio Images" }),
            /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-gray-500", children: "Upload images for this portfolio case" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "mt-5 md:col-span-2 md:mt-0", children: [
            /* @__PURE__ */ jsx(
              DragDropImageUpload,
              {
                onFileSelect: (files) => {
                  const fileArray = Array.isArray(
                    files
                  ) ? files : [files];
                  setData("images", [
                    ...data.images || [],
                    ...fileArray
                  ]);
                  fileArray.forEach((file) => {
                    const reader = new FileReader();
                    reader.onload = (e) => {
                      setImagePreviews((prev) => [
                        ...prev,
                        e.target.result
                      ]);
                    };
                    reader.readAsDataURL(file);
                  });
                },
                onInsert: (files, insertIndex) => {
                  const fileArray = Array.isArray(
                    files
                  ) ? files : [files];
                  const existingImagesCount = (data.existing_images || []).length;
                  if (insertIndex <= existingImagesCount) {
                    [
                      ...data.existing_images || []
                    ];
                    setData("images", [
                      ...data.images || [],
                      ...fileArray
                    ]);
                  } else {
                    const newImageIndex = insertIndex - existingImagesCount;
                    const newImages = [
                      ...data.images || []
                    ];
                    newImages.splice(
                      newImageIndex,
                      0,
                      ...fileArray
                    );
                    setData("images", newImages);
                  }
                  fileArray.forEach(
                    (file, fileIndex) => {
                      const reader = new FileReader();
                      reader.onload = (e) => {
                        setImagePreviews(
                          (prev) => {
                            const newPreviews = [...prev];
                            newPreviews.splice(
                              insertIndex + fileIndex,
                              0,
                              e.target.result
                            );
                            return newPreviews;
                          }
                        );
                      };
                      reader.readAsDataURL(file);
                    }
                  );
                },
                preview: imagePreviews,
                onRemove: (index) => {
                  const existingImagesCount = (data.existing_images || []).length;
                  if (index < existingImagesCount) {
                    const newExistingImages = [
                      ...data.existing_images || []
                    ];
                    newExistingImages.splice(
                      index,
                      1
                    );
                    setData(
                      "existing_images",
                      newExistingImages
                    );
                  } else {
                    const newImageIndex = index - existingImagesCount;
                    const newImages = [
                      ...data.images || []
                    ];
                    newImages.splice(
                      newImageIndex,
                      1
                    );
                    setData("images", newImages);
                  }
                  const newPreviews = [
                    ...imagePreviews
                  ];
                  newPreviews.splice(index, 1);
                  setImagePreviews(newPreviews);
                },
                onReorder: (fromIndex, toIndex) => {
                  const newPreviews = [
                    ...imagePreviews
                  ];
                  const [movedPreview] = newPreviews.splice(
                    fromIndex,
                    1
                  );
                  newPreviews.splice(
                    toIndex,
                    0,
                    movedPreview
                  );
                  setImagePreviews(newPreviews);
                  const existingImagesCount = (data.existing_images || []).length;
                  const totalImages = [
                    ...data.existing_images || [],
                    ...data.images || []
                  ];
                  const [movedImage] = totalImages.splice(
                    fromIndex,
                    1
                  );
                  totalImages.splice(
                    toIndex,
                    0,
                    movedImage
                  );
                  const newExistingImages = totalImages.slice(
                    0,
                    existingImagesCount
                  );
                  const newImages = totalImages.slice(
                    existingImagesCount
                  );
                  setData(
                    "existing_images",
                    newExistingImages
                  );
                  setData("images", newImages);
                },
                multiple: true,
                label: "Upload project images",
                description: "PNG, JPG, GIF up to 2MB each. Drag to reorder."
              }
            ),
            errors.images && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.images }),
            Object.keys(errors).filter(
              (key) => key.startsWith("images.")
            ).map((key) => {
              const imageIndex = key.split(".")[1];
              return /* @__PURE__ */ jsxs(
                "p",
                {
                  className: "mt-1 text-sm text-red-600",
                  children: [
                    /* @__PURE__ */ jsxs("strong", { children: [
                      "Image",
                      " ",
                      parseInt(imageIndex) + 1,
                      ":"
                    ] }),
                    " ",
                    errors[key]
                  ]
                },
                key
              );
            })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxs("div", { className: "flex justify-end", children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              onClick: () => router.visit("/admin/cases"),
              className: "mr-3 cursor-pointer rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "submit",
              disabled: processing,
              className: "inline-flex cursor-pointer justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none disabled:opacity-50",
              children: processing ? "Updating..." : "Update Case"
            }
          )
        ] })
      ] })
    ] }) })
  ] });
};
const __vite_glob_0_11 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Edit$1
}, Symbol.toStringTag, { value: "Module" }));
const Index$2 = ({ cases }) => {
  const handleDelete = (portfolioCase) => {
    if (confirm("Are you sure you want to delete this case?")) {
      router.delete(`/admin/cases/${portfolioCase.slug}`);
    }
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Head, { title: "Cases Management" }),
    /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h1", { className: "text-2xl font-semibold text-gray-900", children: "Cases" }),
          /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-gray-600", children: "Manage your portfolio cases" })
        ] }),
        /* @__PURE__ */ jsxs(
          Link$1,
          {
            href: "/admin/cases/create",
            className: "inline-flex items-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none",
            children: [
              /* @__PURE__ */ jsx(PlusIcon, { className: "mr-2 h-4 w-4" }),
              "New Case"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsx("div", { className: "overflow-hidden bg-white shadow sm:rounded-md", children: cases.data && cases.data.length > 0 ? /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 gap-6 p-6 sm:grid-cols-2 lg:grid-cols-3", children: cases.data.map((portfolioCase) => /* @__PURE__ */ jsxs(
        "div",
        {
          className: "overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm",
          children: [
            /* @__PURE__ */ jsx("div", { className: "aspect-w-16 aspect-h-9", children: /* @__PURE__ */ jsx(
              "img",
              {
                src: portfolioCase.thumbnail || portfolioCase.images && portfolioCase.images[0] || "/images/placeholder.jpg",
                alt: portfolioCase.title,
                className: "h-48 w-full object-cover"
              }
            ) }),
            /* @__PURE__ */ jsxs("div", { className: "p-4", children: [
              /* @__PURE__ */ jsxs("div", { className: "mb-2 flex items-center justify-between", children: [
                /* @__PURE__ */ jsx("h3", { className: "truncate text-lg font-medium text-gray-900", children: portfolioCase.title }),
                /* @__PURE__ */ jsx("div", { className: "flex items-center", children: portfolioCase.is_published ? /* @__PURE__ */ jsx(
                  CheckCircleIcon,
                  {
                    className: "h-5 w-5 text-green-500",
                    title: "Published"
                  }
                ) : /* @__PURE__ */ jsx(
                  XCircleIcon,
                  {
                    className: "h-5 w-5 text-red-500",
                    title: "Draft"
                  }
                ) })
              ] }),
              /* @__PURE__ */ jsx("p", { className: "mb-2 text-sm text-gray-600", children: portfolioCase.company_name }),
              portfolioCase.portfolio_tag && /* @__PURE__ */ jsx("div", { className: "mb-2 flex flex-wrap gap-1", children: /* @__PURE__ */ jsx(
                "span",
                {
                  className: "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium text-white",
                  style: {
                    backgroundColor: portfolioCase.portfolio_tag.color
                  },
                  children: portfolioCase.portfolio_tag.name
                }
              ) }),
              /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center space-x-2", children: [
                  /* @__PURE__ */ jsx(
                    Link$1,
                    {
                      href: `/cases/${portfolioCase.slug}`,
                      target: "_blank",
                      className: "text-gray-400 hover:text-gray-600",
                      title: "View Case",
                      children: /* @__PURE__ */ jsx(EyeIcon, { className: "h-4 w-4" })
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    Link$1,
                    {
                      href: `/admin/cases/${portfolioCase.slug}/edit`,
                      className: "text-indigo-600 hover:text-indigo-900",
                      title: "Edit Case",
                      children: /* @__PURE__ */ jsx(PencilIcon, { className: "h-4 w-4" })
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    "button",
                    {
                      onClick: () => handleDelete(
                        portfolioCase
                      ),
                      className: "cursor-pointer text-red-600 hover:text-red-900",
                      title: "Delete Case",
                      children: /* @__PURE__ */ jsx(TrashIcon, { className: "h-4 w-4" })
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "text-xs text-gray-400", children: [
                  portfolioCase.images ? portfolioCase.images.length : 0,
                  " ",
                  "images"
                ] })
              ] })
            ] })
          ]
        },
        portfolioCase.id
      )) }) : /* @__PURE__ */ jsxs("div", { className: "py-12 text-center", children: [
        /* @__PURE__ */ jsx("p", { className: "text-gray-500", children: "No cases found" }),
        /* @__PURE__ */ jsxs(
          Link$1,
          {
            href: "/admin/cases/create",
            className: "mt-4 inline-flex items-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700",
            children: [
              /* @__PURE__ */ jsx(PlusIcon, { className: "mr-2 h-4 w-4" }),
              "Create your first case"
            ]
          }
        )
      ] }) }),
      cases.links && cases.links.length > 3 && /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between border-t border-gray-200 bg-white px-4 py-3 sm:px-6", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex flex-1 justify-between sm:hidden", children: [
          cases.prev_page_url && /* @__PURE__ */ jsx(
            Link$1,
            {
              href: cases.prev_page_url,
              className: "relative inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50",
              children: "Previous"
            }
          ),
          cases.next_page_url && /* @__PURE__ */ jsx(
            Link$1,
            {
              href: cases.next_page_url,
              className: "relative ml-3 inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50",
              children: "Next"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "hidden sm:flex sm:flex-1 sm:items-center sm:justify-between", children: [
          /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsxs("p", { className: "text-sm text-gray-700", children: [
            "Showing",
            " ",
            /* @__PURE__ */ jsx("span", { className: "font-medium", children: cases.from }),
            " ",
            "to",
            " ",
            /* @__PURE__ */ jsx("span", { className: "font-medium", children: cases.to }),
            " ",
            "of",
            " ",
            /* @__PURE__ */ jsx("span", { className: "font-medium", children: cases.total }),
            " ",
            "results"
          ] }) }),
          /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx("nav", { className: "relative z-0 inline-flex -space-x-px rounded-md shadow-sm", children: cases.links.map((link, index) => /* @__PURE__ */ jsx(
            Link$1,
            {
              href: link.url || "#",
              className: `relative inline-flex items-center border px-4 py-2 text-sm font-medium ${link.active ? "z-10 border-indigo-500 bg-indigo-50 text-indigo-600" : "border-gray-300 bg-white text-gray-500 hover:bg-gray-50"} ${index === 0 ? "rounded-l-md" : ""} ${index === cases.links.length - 1 ? "rounded-r-md" : ""}`,
              dangerouslySetInnerHTML: {
                __html: link.label
              }
            },
            index
          )) }) })
        ] })
      ] })
    ] })
  ] });
};
const __vite_glob_0_12 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Index$2
}, Symbol.toStringTag, { value: "Module" }));
const Index$1 = ({ contactQueries, filters }) => {
  const [selectedQueries, setSelectedQueries] = useState([]);
  const [newQueries, setNewQueries] = useState([]);
  const [readNewQueries, setReadNewQueries] = useState([]);
  const [lastCacheTimestamp, setLastCacheTimestamp] = useState(0);
  const [isListening, setIsListening] = useState(true);
  const [isUserInteracting, setIsUserInteracting] = useState(false);
  const [pollingError, setPollingError] = useState(null);
  const cacheCheckIntervalRef = useRef(null);
  const interactionTimeoutRef = useRef(null);
  const { data, setData, get, processing } = useForm({
    search: filters.search || "",
    date_from: filters.date_from || "",
    date_to: filters.date_to || ""
  });
  const checkCacheTimestamp = async () => {
    if (!isListening || isUserInteracting) {
      return;
    }
    try {
      const response = await axios.get(
        "/admin/contact-queries/cache-timestamp",
        {
          headers: {
            "X-Requested-With": "XMLHttpRequest",
            Accept: "application/json"
          }
        }
      );
      if (response.data.success) {
        const currentCacheTimestamp = response.data.cache_timestamp;
        if (currentCacheTimestamp > lastCacheTimestamp) {
          await fetchNewQueries(currentCacheTimestamp);
          setLastCacheTimestamp(currentCacheTimestamp);
        }
        setPollingError(null);
      }
    } catch (error) {
      console.error("Cache timestamp check error:", error);
      setPollingError("Failed to check for updates");
    }
  };
  const fetchNewQueries = async (cacheTimestamp) => {
    try {
      const response = await axios.get(
        "/admin/contact-queries/check-updates",
        {
          params: { last_check: lastCacheTimestamp },
          headers: {
            "X-Requested-With": "XMLHttpRequest",
            Accept: "application/json"
          }
        }
      );
      if (response.data.success && response.data.has_updates) {
        const existingIds = /* @__PURE__ */ new Set([
          ...newQueries.map((q) => q.id),
          ...readNewQueries.map((q) => q.id),
          ...(contactQueries.data || []).map((q) => q.id)
        ]);
        const uniqueNewQueries = response.data.data.filter(
          (query) => !existingIds.has(query.id)
        );
        if (uniqueNewQueries.length > 0) {
          setNewQueries((prev) => [...uniqueNewQueries, ...prev]);
        }
      }
    } catch (error) {
      console.error("Fetch new queries error:", error);
      setPollingError("Failed to fetch new queries");
    }
  };
  const manualRefresh = async () => {
    setPollingError(null);
    await checkCacheTimestamp();
  };
  const handleUserInteraction = () => {
    setIsUserInteracting(true);
    if (interactionTimeoutRef.current) {
      clearTimeout(interactionTimeoutRef.current);
    }
    interactionTimeoutRef.current = setTimeout(() => {
      setIsUserInteracting(false);
    }, 3e3);
  };
  useEffect(() => {
    if (isListening) {
      checkCacheTimestamp();
      cacheCheckIntervalRef.current = setInterval(
        checkCacheTimestamp,
        1e4
      );
    }
    return () => {
      if (cacheCheckIntervalRef.current) {
        clearInterval(cacheCheckIntervalRef.current);
      }
    };
  }, [isListening]);
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        setIsListening(false);
      } else {
        setIsListening(true);
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );
    };
  }, []);
  useEffect(() => {
    const events = [
      "mousedown",
      "mousemove",
      "keypress",
      "scroll",
      "touchstart"
    ];
    events.forEach((event) => {
      document.addEventListener(event, handleUserInteraction, {
        passive: true
      });
    });
    return () => {
      events.forEach((event) => {
        document.removeEventListener(event, handleUserInteraction);
      });
      if (interactionTimeoutRef.current) {
        clearTimeout(interactionTimeoutRef.current);
      }
    };
  }, []);
  useEffect(() => {
    return () => {
      if (cacheCheckIntervalRef.current) {
        clearInterval(cacheCheckIntervalRef.current);
      }
      if (interactionTimeoutRef.current) {
        clearTimeout(interactionTimeoutRef.current);
      }
    };
  }, []);
  const handleSearch = (e) => {
    e.preventDefault();
    setNewQueries([]);
    setReadNewQueries([]);
    setLastCacheTimestamp(0);
    get("/admin/contact-queries", {
      preserveState: true,
      preserveScroll: true
    });
  };
  const markNewQueriesAsRead = () => {
    if (newQueries.length > 0) {
      setReadNewQueries((prev) => [...prev, ...newQueries]);
      setNewQueries([]);
    }
  };
  const handleDelete = (query) => {
    if (confirm("Are you sure you want to delete this contact query?")) {
      router.delete(`/admin/contact-queries/${query.id}`);
    }
  };
  const handleBulkDelete = () => {
    if (selectedQueries.length === 0) return;
    if (confirm(
      `Are you sure you want to delete ${selectedQueries.length} selected queries?`
    )) {
      router.delete("/admin/contact-queries", {
        data: { ids: selectedQueries },
        onSuccess: () => setSelectedQueries([])
      });
    }
  };
  const toggleSelectAll = () => {
    if (selectedQueries.length === allQueries.length) {
      setSelectedQueries([]);
    } else {
      setSelectedQueries(allQueries.map((query) => query.id));
    }
  };
  const toggleSelect = (queryId) => {
    if (selectedQueries.includes(queryId)) {
      setSelectedQueries(selectedQueries.filter((id) => id !== queryId));
    } else {
      setSelectedQueries([...selectedQueries, queryId]);
    }
  };
  const queryMap = /* @__PURE__ */ new Map();
  (contactQueries.data || []).forEach((query) => {
    queryMap.set(query.id, { ...query, isNew: false, isReadNew: false });
  });
  readNewQueries.forEach((query) => {
    queryMap.set(query.id, { ...query, isNew: false, isReadNew: true });
  });
  newQueries.forEach((query) => {
    queryMap.set(query.id, { ...query, isNew: true, isReadNew: false });
  });
  const allQueries = Array.from(queryMap.values()).sort(
    (a, b) => new Date(b.created_at) - new Date(a.created_at)
  );
  const unreadNewQueries = newQueries;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Head, { title: "Contact Queries" }),
    /* @__PURE__ */ jsx("style", { jsx: true, children: `
                .fade-in-query {
                    animation: fadeInSlide 0.8s ease-out forwards;
                    opacity: 0;
                    transform: translateY(-10px);
                }

                @keyframes fadeInSlide {
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .new-query-highlight {
                    background: linear-gradient(
                        90deg,
                        rgba(59, 130, 246, 0.1) 0%,
                        rgba(59, 130, 246, 0.05) 100%
                    );
                    border-left: 3px solid #3b82f6;
                }
            ` }),
    /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h1", { className: "text-2xl font-semibold text-gray-900", children: "Contact Queries" }),
          /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-gray-600", children: "Manage contact form submissions" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex space-x-3", children: [
          selectedQueries.length > 0 && /* @__PURE__ */ jsxs(
            "button",
            {
              onClick: handleBulkDelete,
              className: "inline-flex items-center rounded-md border border-transparent bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700",
              children: [
                /* @__PURE__ */ jsx(TrashIcon, { className: "mr-2 h-4 w-4" }),
                "Delete Selected (",
                selectedQueries.length,
                ")"
              ]
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: manualRefresh,
              className: "inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50",
              title: "Check for new queries",
              children: "🔄 Refresh"
            }
          ),
          /* @__PURE__ */ jsxs(
            "a",
            {
              href: "/admin/contact-queries/export",
              className: "inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50",
              children: [
                /* @__PURE__ */ jsx(FileArrowDownIcon, { className: "mr-2 h-4 w-4" }),
                "Export Excel"
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "rounded-lg bg-white p-6 shadow", children: /* @__PURE__ */ jsxs(
        "form",
        {
          onSubmit: handleSearch,
          className: "grid grid-cols-1 gap-4 sm:grid-cols-4",
          children: [
            /* @__PURE__ */ jsxs("div", { className: "sm:col-span-2", children: [
              /* @__PURE__ */ jsx(
                "label",
                {
                  htmlFor: "search",
                  className: "block text-sm font-medium text-gray-700",
                  children: "Search"
                }
              ),
              /* @__PURE__ */ jsxs("div", { className: "relative mt-1 rounded-md shadow-sm", children: [
                /* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3", children: /* @__PURE__ */ jsx(MagnifyingGlassIcon, { className: "h-5 w-5 text-gray-400" }) }),
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    type: "text",
                    name: "search",
                    id: "search",
                    value: data.search,
                    onChange: (e) => setData("search", e.target.value),
                    className: "block w-full rounded-md border-gray-300 p-2 pl-10 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm",
                    placeholder: "Search by name, email, company..."
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx(
                "label",
                {
                  htmlFor: "date_from",
                  className: "block text-sm font-medium text-gray-700",
                  children: "From Date"
                }
              ),
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "date",
                  name: "date_from",
                  id: "date_from",
                  value: data.date_from,
                  onChange: (e) => setData("date_from", e.target.value),
                  className: "mt-1 block w-full rounded-md border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx(
                "label",
                {
                  htmlFor: "date_to",
                  className: "block text-sm font-medium text-gray-700",
                  children: "To Date"
                }
              ),
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "date",
                  name: "date_to",
                  id: "date_to",
                  value: data.date_to,
                  onChange: (e) => setData("date_to", e.target.value),
                  className: "mt-1 block w-full rounded-md border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex justify-end space-x-3 sm:col-span-4", children: [
              /* @__PURE__ */ jsx(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    setData({
                      search: "",
                      date_from: "",
                      date_to: ""
                    });
                    router.get("/admin/contact-queries");
                  },
                  className: "rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50",
                  children: "Clear"
                }
              ),
              /* @__PURE__ */ jsx(
                "button",
                {
                  type: "submit",
                  disabled: processing,
                  className: "cursor-pointer rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 disabled:opacity-50",
                  children: processing ? "Searching..." : "Search"
                }
              )
            ] })
          ]
        }
      ) }),
      /* @__PURE__ */ jsx("div", { className: "overflow-hidden bg-white shadow sm:rounded-md", children: allQueries.length > 0 ? /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx("div", { className: "border-b border-gray-200 px-4 py-3", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center", children: [
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "checkbox",
                checked: selectedQueries.length === allQueries.length,
                onChange: toggleSelectAll,
                className: "h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              }
            ),
            /* @__PURE__ */ jsxs("label", { className: "ml-2 text-sm text-gray-700", children: [
              "Select all (",
              allQueries.length,
              ")"
            ] })
          ] }),
          unreadNewQueries.length > 0 && /* @__PURE__ */ jsxs("div", { className: "flex items-center space-x-3", children: [
            /* @__PURE__ */ jsxs("div", { className: "text-sm font-medium text-blue-600", children: [
              unreadNewQueries.length,
              " new",
              " ",
              unreadNewQueries.length === 1 ? "query" : "queries"
            ] }),
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: markNewQueriesAsRead,
                className: "text-xs text-gray-500 underline hover:text-gray-700",
                children: "Mark as read"
              }
            )
          ] }),
          pollingError && /* @__PURE__ */ jsxs("div", { className: "flex items-center space-x-2 text-sm text-red-600", children: [
            /* @__PURE__ */ jsxs("span", { children: [
              "⚠️ ",
              pollingError
            ] }),
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => {
                  setPollingError(null);
                  checkForUpdates();
                },
                className: "text-xs underline hover:text-red-700",
                children: "Retry"
              }
            )
          ] })
        ] }) }),
        /* @__PURE__ */ jsx("ul", { className: "divide-y divide-gray-200", children: allQueries.map((query) => {
          return /* @__PURE__ */ jsx(
            "li",
            {
              className: `px-4 py-4 ${query.isNew ? "fade-in-query new-query-highlight" : ""}`,
              children: /* @__PURE__ */ jsxs("div", { className: "flex items-start space-x-4", children: [
                /* @__PURE__ */ jsx("div", { className: "flex-shrink-0 pt-1", children: /* @__PURE__ */ jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: selectedQueries.includes(
                      query.id
                    ),
                    onChange: () => toggleSelect(
                      query.id
                    ),
                    className: "h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                  }
                ) }),
                /* @__PURE__ */ jsxs("div", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
                    /* @__PURE__ */ jsxs("div", { className: "flex items-center space-x-3", children: [
                      /* @__PURE__ */ jsx("div", { className: "flex-shrink-0", children: /* @__PURE__ */ jsx("div", { className: "flex h-10 w-10 items-center justify-center rounded-full bg-gray-200", children: /* @__PURE__ */ jsxs("span", { className: "text-sm font-medium text-gray-700", children: [
                        query.name.charAt(
                          0
                        ),
                        query.name.split(
                          " "
                        )[1]?.charAt(
                          0
                        ) || ""
                      ] }) }) }),
                      /* @__PURE__ */ jsxs("div", { children: [
                        /* @__PURE__ */ jsx("p", { className: "text-sm font-medium text-gray-900", children: query.name }),
                        /* @__PURE__ */ jsxs("div", { className: "flex items-center space-x-4 text-sm text-gray-500", children: [
                          /* @__PURE__ */ jsxs("div", { className: "flex items-center", children: [
                            /* @__PURE__ */ jsx(EnvelopeIcon, { className: "mr-1 h-4 w-4" }),
                            query.email
                          ] }),
                          query.phone_number && /* @__PURE__ */ jsxs("div", { className: "flex items-center", children: [
                            /* @__PURE__ */ jsx(PhoneIcon, { className: "mr-1 h-4 w-4" }),
                            query.phone_number
                          ] }),
                          query.company_name && /* @__PURE__ */ jsxs("div", { className: "flex items-center", children: [
                            /* @__PURE__ */ jsx(BuildingOfficeIcon, { className: "mr-1 h-4 w-4" }),
                            query.company_name
                          ] })
                        ] })
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxs("div", { className: "flex items-center space-x-2", children: [
                      /* @__PURE__ */ jsxs("div", { className: "flex items-center text-sm text-gray-500", children: [
                        /* @__PURE__ */ jsx(CalendarIcon, { className: "mr-1 h-4 w-4" }),
                        new Date(
                          query.created_at
                        ).toLocaleDateString()
                      ] }),
                      /* @__PURE__ */ jsx(
                        "button",
                        {
                          onClick: () => handleDelete(
                            query
                          ),
                          className: "cursor-pointer text-red-600 hover:text-red-900",
                          title: "Delete Query",
                          children: /* @__PURE__ */ jsx(TrashIcon, { className: "h-4 w-4" })
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ jsx("div", { className: "mt-2", children: /* @__PURE__ */ jsxs("p", { className: "text-sm text-gray-600", children: [
                    /* @__PURE__ */ jsx("span", { className: "font-medium", children: "Message:" }),
                    " ",
                    query.message
                  ] }) })
                ] })
              ] })
            },
            query.id
          );
        }) })
      ] }) : /* @__PURE__ */ jsx("div", { className: "py-12 text-center", children: /* @__PURE__ */ jsx("p", { className: "text-gray-500", children: "No contact queries found" }) }) })
    ] })
  ] });
};
const __vite_glob_0_13 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Index$1
}, Symbol.toStringTag, { value: "Module" }));
const Dashboard = ({ stats }) => {
  const [recentQueries, setRecentQueries] = useState(
    stats.recent_queries || []
  );
  const [newQueries, setNewQueries] = useState([]);
  const [lastCacheTimestamp, setLastCacheTimestamp] = useState(0);
  const [isListening, setIsListening] = useState(true);
  const [isUserInteracting, setIsUserInteracting] = useState(false);
  const [removingQueryId, setRemovingQueryId] = useState(null);
  const updateCheckIntervalRef = useRef(null);
  const interactionTimeoutRef = useRef(null);
  const statCards = [
    {
      name: "Total Articles",
      value: stats.articles,
      icon: ArticleIcon,
      color: "bg-blue-500"
    },
    {
      name: "Total Cases",
      value: stats.cases,
      icon: BriefcaseIcon,
      color: "bg-green-500"
    },
    {
      name: "Contact Queries",
      value: stats.contact_queries,
      icon: ChatCircleIcon,
      color: "bg-yellow-500"
    }
  ];
  const checkCacheTimestamp = async () => {
    if (!isListening || isUserInteracting) {
      return;
    }
    try {
      const response = await axios.get(
        "/admin/contact-queries/cache-timestamp",
        {
          headers: {
            "X-Requested-With": "XMLHttpRequest",
            Accept: "application/json"
          }
        }
      );
      if (response.data.success) {
        const currentCacheTimestamp = response.data.cache_timestamp;
        if (currentCacheTimestamp > lastCacheTimestamp) {
          await fetchNewQueries();
          setLastCacheTimestamp(currentCacheTimestamp);
        }
      }
    } catch (error) {
      console.error("Dashboard cache timestamp check error:", error);
    }
  };
  const fetchNewQueries = async () => {
    try {
      const response = await axios.get(
        "/admin/contact-queries/check-updates",
        {
          params: { last_check: lastCacheTimestamp },
          headers: {
            "X-Requested-With": "XMLHttpRequest",
            Accept: "application/json"
          }
        }
      );
      if (response.data.success && response.data.has_updates) {
        const latestQueries = response.data.data.slice(0, 3);
        const existingIds = /* @__PURE__ */ new Set([
          ...newQueries.map((q) => q.id),
          ...recentQueries.map((q) => q.id)
        ]);
        const uniqueNewQueries = latestQueries.filter(
          (query) => !existingIds.has(query.id)
        );
        if (uniqueNewQueries.length > 0) {
          setNewQueries((prev) => [...uniqueNewQueries, ...prev]);
        }
      }
    } catch (error) {
      console.error("Dashboard fetch new queries error:", error);
    }
  };
  const handleUserInteraction = () => {
    setIsUserInteracting(true);
    if (interactionTimeoutRef.current) {
      clearTimeout(interactionTimeoutRef.current);
    }
    interactionTimeoutRef.current = setTimeout(() => {
      setIsUserInteracting(false);
    }, 3e3);
  };
  useEffect(() => {
    if (isListening) {
      checkCacheTimestamp();
      updateCheckIntervalRef.current = setInterval(
        checkCacheTimestamp,
        1e4
      );
    }
    return () => {
      if (updateCheckIntervalRef.current) {
        clearInterval(updateCheckIntervalRef.current);
      }
    };
  }, [isListening]);
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        setIsListening(false);
      } else {
        setIsListening(true);
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );
    };
  }, []);
  useEffect(() => {
    const events = [
      "mousedown",
      "mousemove",
      "keypress",
      "scroll",
      "touchstart"
    ];
    events.forEach((event) => {
      document.addEventListener(event, handleUserInteraction, {
        passive: true
      });
    });
    return () => {
      events.forEach((event) => {
        document.removeEventListener(event, handleUserInteraction);
      });
      if (interactionTimeoutRef.current) {
        clearTimeout(interactionTimeoutRef.current);
      }
    };
  }, []);
  useEffect(() => {
    return () => {
      if (updateCheckIntervalRef.current) {
        clearInterval(updateCheckIntervalRef.current);
      }
      if (interactionTimeoutRef.current) {
        clearTimeout(interactionTimeoutRef.current);
      }
    };
  }, []);
  const displayQueries = [...newQueries, ...recentQueries].slice(0, 3);
  useEffect(() => {
    if (newQueries.length > 0) {
      const totalQueries = newQueries.length + recentQueries.length;
      if (totalQueries > 3) {
        const queriesToRemove = totalQueries - 3;
        const oldestQueries = recentQueries.slice(-queriesToRemove);
        oldestQueries.forEach((query, index) => {
          setTimeout(() => {
            setRemovingQueryId(query.id);
            setTimeout(() => {
              setRecentQueries(
                (prev) => prev.filter((q) => q.id !== query.id)
              );
              setRemovingQueryId(null);
            }, 500);
          }, index * 100);
        });
      }
      setTimeout(() => {
        setRecentQueries(
          (prev) => [...newQueries, ...prev].slice(0, 3)
        );
        setNewQueries([]);
      }, 800);
    }
  }, [newQueries]);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Head, { title: "Admin Dashboard" }),
    /* @__PURE__ */ jsx("style", { jsx: true, children: `
                .dashboard-query-fade-in {
                    animation: dashboardFadeInSlide 0.8s ease-out forwards;
                    opacity: 0;
                    transform: translateY(-10px);
                }

                .dashboard-query-fade-out {
                    animation: dashboardFadeOutSlide 0.5s ease-in forwards;
                    opacity: 1;
                    transform: translateY(0);
                }

                @keyframes dashboardFadeInSlide {
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes dashboardFadeOutSlide {
                    to {
                        opacity: 0;
                        transform: translateY(10px);
                    }
                }

                .dashboard-new-query-highlight {
                    background: linear-gradient(
                        90deg,
                        rgba(59, 130, 246, 0.08) 0%,
                        rgba(59, 130, 246, 0.03) 100%
                    );
                    border-left: 2px solid #3b82f6;
                }
            ` }),
    /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h1", { className: "text-2xl font-semibold text-gray-900", children: "Dashboard" }),
        /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-gray-600", children: "Welcome to your admin panel. Here's an overview of your content." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3", children: statCards.map((stat) => /* @__PURE__ */ jsxs(
        "div",
        {
          className: "relative overflow-hidden rounded-lg bg-white px-4 pt-5 pb-12 shadow sm:px-6 sm:pt-6",
          children: [
            /* @__PURE__ */ jsxs("dt", { children: [
              /* @__PURE__ */ jsx(
                "div",
                {
                  className: `absolute ${stat.color} rounded-md p-3`,
                  children: /* @__PURE__ */ jsx(
                    stat.icon,
                    {
                      className: "h-6 w-6 text-white",
                      "aria-hidden": "true"
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsx("p", { className: "ml-16 truncate text-sm font-medium text-gray-500", children: stat.name })
            ] }),
            /* @__PURE__ */ jsx("dd", { className: "ml-16 flex items-baseline pb-6 sm:pb-7", children: /* @__PURE__ */ jsx("p", { className: "text-2xl font-semibold text-gray-900", children: stat.value }) })
          ]
        },
        stat.name
      )) }),
      /* @__PURE__ */ jsx("div", { className: "rounded-lg bg-white shadow", children: /* @__PURE__ */ jsxs("div", { className: "px-4 py-5 sm:p-6", children: [
        /* @__PURE__ */ jsxs("div", { className: "mb-4 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center space-x-3", children: [
            /* @__PURE__ */ jsx("h3", { className: "text-lg leading-6 font-medium text-gray-900", children: "Recent Contact Queries" }),
            newQueries.length > 0 && /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-800", children: [
              newQueries.length,
              " new"
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center space-x-3", children: [
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => checkForUpdates(),
                className: "text-xs text-gray-500 underline hover:text-gray-700",
                title: "Check for new queries",
                children: "🔄 Refresh"
              }
            ),
            /* @__PURE__ */ jsx(
              "a",
              {
                href: "/admin/contact-queries",
                className: "text-sm font-medium text-indigo-600 hover:text-indigo-500",
                children: "View all →"
              }
            )
          ] })
        ] }),
        displayQueries.length > 0 ? /* @__PURE__ */ jsx("div", { className: "flow-root", children: /* @__PURE__ */ jsx("ul", { className: "-my-5 divide-y divide-gray-200", children: displayQueries.map((query) => {
          const isNewQuery = newQueries.some(
            (nq) => nq.id === query.id
          );
          const isRemoving = removingQueryId === query.id;
          return /* @__PURE__ */ jsxs(
            "li",
            {
              className: `py-4 ${isNewQuery ? "dashboard-query-fade-in dashboard-new-query-highlight" : ""} ${isRemoving ? "dashboard-query-fade-out" : ""}`,
              children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center space-x-4", children: [
                  /* @__PURE__ */ jsx("div", { className: "flex-shrink-0", children: /* @__PURE__ */ jsx("div", { className: "flex h-8 w-8 items-center justify-center rounded-full bg-gray-200", children: /* @__PURE__ */ jsxs("span", { className: "text-sm font-medium text-gray-700", children: [
                    query.name.charAt(
                      0
                    ),
                    query.name.split(
                      " "
                    )[1]?.charAt(
                      0
                    ) || ""
                  ] }) }) }),
                  /* @__PURE__ */ jsxs("div", { className: "min-w-0 flex-1", children: [
                    /* @__PURE__ */ jsx("p", { className: "truncate text-sm font-medium text-gray-900", children: query.name }),
                    /* @__PURE__ */ jsx("p", { className: "truncate text-sm text-gray-500", children: query.email }),
                    query.company_name && /* @__PURE__ */ jsx("p", { className: "truncate text-sm text-gray-500", children: query.company_name })
                  ] }),
                  /* @__PURE__ */ jsx("div", { className: "flex-shrink-0 text-sm text-gray-500", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center", children: [
                    /* @__PURE__ */ jsx(ClockIcon, { className: "mr-1 h-4 w-4" }),
                    new Date(
                      query.created_at
                    ).toLocaleDateString()
                  ] }) })
                ] }),
                /* @__PURE__ */ jsx("div", { className: "mt-2", children: /* @__PURE__ */ jsx("p", { className: "line-clamp-2 text-sm text-gray-600", children: query.message }) })
              ]
            },
            query.id
          );
        }) }) }) : /* @__PURE__ */ jsx("p", { className: "py-4 text-center text-gray-500", children: "No recent contact queries" })
      ] }) })
    ] })
  ] });
};
const __vite_glob_0_14 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Dashboard
}, Symbol.toStringTag, { value: "Module" }));
const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { data, setData, post, processing, errors } = useForm({
    email: "",
    password: "",
    remember: false
  });
  const handleSubmit = (e) => {
    e.preventDefault();
    post("/admin/login");
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Head, { title: "Admin Login" }),
    /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxs("div", { className: "w-full max-w-md space-y-8", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h2", { className: "mt-6 text-center text-3xl font-extrabold text-gray-900", children: "Admin Panel" }),
        /* @__PURE__ */ jsx("p", { className: "mt-2 text-center text-sm text-gray-600", children: "Sign in to your admin account" })
      ] }),
      /* @__PURE__ */ jsxs("form", { className: "mt-8 space-y-6", onSubmit: handleSubmit, children: [
        /* @__PURE__ */ jsxs("div", { className: "-space-y-px rounded-md shadow-sm", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { htmlFor: "email", className: "sr-only", children: "Email address" }),
            /* @__PURE__ */ jsx(
              "input",
              {
                id: "email",
                name: "email",
                type: "email",
                autoComplete: "email",
                required: true,
                className: `relative block w-full appearance-none rounded-none border px-3 py-2 ${errors.email ? "border-red-300" : "border-gray-300"} rounded-t-md text-gray-900 placeholder-gray-500 focus:z-10 focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none sm:text-sm`,
                placeholder: "Email address",
                value: data.email,
                onChange: (e) => setData("email", e.target.value)
              }
            ),
            errors.email && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.email })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsx("label", { htmlFor: "password", className: "sr-only", children: "Password" }),
            /* @__PURE__ */ jsx(
              "input",
              {
                id: "password",
                name: "password",
                type: showPassword ? "text" : "password",
                autoComplete: "current-password",
                required: true,
                className: `relative block w-full appearance-none rounded-none border px-3 py-2 pr-10 ${errors.password ? "border-red-300" : "border-gray-300"} rounded-b-md text-gray-900 placeholder-gray-500 focus:z-10 focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none sm:text-sm`,
                placeholder: "Password",
                value: data.password,
                onChange: (e) => setData("password", e.target.value)
              }
            ),
            /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                className: "absolute inset-y-0 right-0 flex items-center pr-3",
                onClick: () => setShowPassword(!showPassword),
                children: showPassword ? /* @__PURE__ */ jsx(EyeSlashIcon, { className: "h-5 w-5 text-gray-400" }) : /* @__PURE__ */ jsx(EyeIcon, { className: "h-5 w-5 text-gray-400" })
              }
            ),
            errors.password && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.password })
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center", children: [
          /* @__PURE__ */ jsx(
            "input",
            {
              id: "remember",
              name: "remember",
              type: "checkbox",
              className: "h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500",
              checked: data.remember,
              onChange: (e) => setData("remember", e.target.checked)
            }
          ),
          /* @__PURE__ */ jsx(
            "label",
            {
              htmlFor: "remember",
              className: "ml-2 block text-sm text-gray-900",
              children: "Remember me"
            }
          )
        ] }) }),
        /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx(
          "button",
          {
            type: "submit",
            disabled: processing,
            className: "group relative flex w-full cursor-pointer justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50",
            children: processing ? "Signing in..." : "Sign in"
          }
        ) })
      ] })
    ] }) })
  ] });
};
const __vite_glob_0_15 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Login
}, Symbol.toStringTag, { value: "Module" }));
const Create = () => {
  const { data, setData, post, processing, errors } = useForm({
    name: "",
    color: "#3B82F6",
    description: "",
    is_active: true
  });
  const handleSubmit = (e) => {
    e.preventDefault();
    post("/admin/portfolio-tags");
  };
  const colorPresets = [
    "#3B82F6",
    // Blue
    "#EF4444",
    // Red
    "#10B981",
    // Green
    "#F59E0B",
    // Yellow
    "#8B5CF6",
    // Purple
    "#EC4899",
    // Pink
    "#06B6D4",
    // Cyan
    "#84CC16",
    // Lime
    "#F97316",
    // Orange
    "#6B7280"
    // Gray
  ];
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Head, { title: "Create Portfolio Tag" }),
    /* @__PURE__ */ jsx("div", { className: "min-h-screen bg-gray-50 py-6", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-3xl px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsx("div", { className: "mb-8", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center", children: [
        /* @__PURE__ */ jsx(
          "button",
          {
            onClick: () => router.visit("/admin/portfolio-tags"),
            className: "mr-4 p-2 text-gray-400 hover:text-gray-600",
            children: /* @__PURE__ */ jsx(ArrowLeftIcon, { className: "h-5 w-5" })
          }
        ),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h1", { className: "text-2xl font-semibold text-gray-900", children: "Create Portfolio Tag" }),
          /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-gray-600", children: "Create a new tag for organizing portfolio cases" })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [
        /* @__PURE__ */ jsx("div", { className: "bg-white px-4 py-5 shadow sm:rounded-lg sm:p-6", children: /* @__PURE__ */ jsxs("div", { className: "md:grid md:grid-cols-3 md:gap-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "md:col-span-1", children: [
            /* @__PURE__ */ jsx("h3", { className: "text-lg leading-6 font-medium text-gray-900", children: "Tag Information" }),
            /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-gray-500", children: "Basic information about the portfolio tag" })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "mt-5 md:col-span-2 md:mt-0", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-6 gap-6", children: [
            /* @__PURE__ */ jsxs("div", { className: "col-span-6", children: [
              /* @__PURE__ */ jsx(
                "label",
                {
                  htmlFor: "name",
                  className: "block text-sm font-medium text-gray-700",
                  children: "Name"
                }
              ),
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "text",
                  name: "name",
                  id: "name",
                  value: data.name,
                  onChange: (e) => setData(
                    "name",
                    e.target.value
                  ),
                  className: "mt-1 block w-full rounded-md border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm",
                  placeholder: "e.g., Web Design, Mobile App, Branding"
                }
              ),
              errors.name && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.name })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "col-span-6", children: [
              /* @__PURE__ */ jsx(
                "label",
                {
                  htmlFor: "description",
                  className: "block text-sm font-medium text-gray-700",
                  children: "Description (Optional)"
                }
              ),
              /* @__PURE__ */ jsx(
                "textarea",
                {
                  id: "description",
                  name: "description",
                  rows: 3,
                  value: data.description,
                  onChange: (e) => setData(
                    "description",
                    e.target.value
                  ),
                  className: "mt-1 block w-full rounded-md border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm",
                  placeholder: "Brief description of what this tag represents"
                }
              ),
              errors.description && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.description })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "col-span-6", children: [
              /* @__PURE__ */ jsx("label", { className: "block text-sm font-medium text-gray-700", children: "Color" }),
              /* @__PURE__ */ jsxs("div", { className: "mt-2", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center space-x-3", children: [
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      type: "color",
                      value: data.color,
                      onChange: (e) => setData(
                        "color",
                        e.target.value
                      ),
                      className: "h-10 w-16 rounded-md border border-gray-300"
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      type: "text",
                      value: data.color,
                      onChange: (e) => setData(
                        "color",
                        e.target.value
                      ),
                      className: "block w-24 rounded-md border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm",
                      placeholder: "#3B82F6"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsx("div", { className: "mt-3 flex flex-wrap gap-2", children: colorPresets.map(
                  (color) => /* @__PURE__ */ jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setData(
                        "color",
                        color
                      ),
                      className: `h-8 w-8 rounded-full border-2 ${data.color === color ? "border-gray-900" : "border-gray-300"}`,
                      style: {
                        backgroundColor: color
                      }
                    },
                    color
                  )
                ) })
              ] }),
              errors.color && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.color })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "col-span-6", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center", children: [
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    id: "is_active",
                    name: "is_active",
                    type: "checkbox",
                    checked: data.is_active,
                    onChange: (e) => setData(
                      "is_active",
                      e.target.checked
                    ),
                    className: "h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                  }
                ),
                /* @__PURE__ */ jsx(
                  "label",
                  {
                    htmlFor: "is_active",
                    className: "ml-2 block text-sm text-gray-900",
                    children: "Active"
                  }
                )
              ] }),
              /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-gray-500", children: "Only active tags will be available for selection" })
            ] })
          ] }) })
        ] }) }),
        /* @__PURE__ */ jsxs("div", { className: "flex justify-end", children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              onClick: () => router.visit("/admin/portfolio-tags"),
              className: "mr-3 cursor-pointer rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "submit",
              disabled: processing,
              className: "inline-flex cursor-pointer justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none disabled:opacity-50",
              children: processing ? "Creating..." : "Create Tag"
            }
          )
        ] })
      ] })
    ] }) })
  ] });
};
const __vite_glob_0_16 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Create
}, Symbol.toStringTag, { value: "Module" }));
const Edit = ({ tag }) => {
  const { data, setData, post, processing, errors } = useForm({
    name: tag.name || "",
    color: tag.color || "#3B82F6",
    description: tag.description || "",
    is_active: tag.is_active ?? true,
    _method: "PUT"
  });
  const handleSubmit = (e) => {
    e.preventDefault();
    post(`/admin/portfolio-tags/${tag.id}`);
  };
  const colorPresets = [
    "#3B82F6",
    // Blue
    "#EF4444",
    // Red
    "#10B981",
    // Green
    "#F59E0B",
    // Yellow
    "#8B5CF6",
    // Purple
    "#EC4899",
    // Pink
    "#06B6D4",
    // Cyan
    "#84CC16",
    // Lime
    "#F97316",
    // Orange
    "#6B7280"
    // Gray
  ];
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Head, { title: `Edit Tag - ${tag.name}` }),
    /* @__PURE__ */ jsx("div", { className: "min-h-screen bg-gray-50 py-6", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-3xl px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsx("div", { className: "mb-8", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center", children: [
        /* @__PURE__ */ jsx(
          "button",
          {
            onClick: () => router.visit("/admin/portfolio-tags"),
            className: "mr-4 p-2 text-gray-400 hover:text-gray-600",
            children: /* @__PURE__ */ jsx(ArrowLeftIcon, { className: "h-5 w-5" })
          }
        ),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h1", { className: "text-2xl font-semibold text-gray-900", children: "Edit Portfolio Tag" }),
          /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-gray-600", children: "Update the portfolio tag information" })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [
        /* @__PURE__ */ jsx("div", { className: "bg-white px-4 py-5 shadow sm:rounded-lg sm:p-6", children: /* @__PURE__ */ jsxs("div", { className: "md:grid md:grid-cols-3 md:gap-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "md:col-span-1", children: [
            /* @__PURE__ */ jsx("h3", { className: "text-lg leading-6 font-medium text-gray-900", children: "Tag Information" }),
            /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-gray-500", children: "Basic information about the portfolio tag" })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "mt-5 md:col-span-2 md:mt-0", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-6 gap-6", children: [
            /* @__PURE__ */ jsxs("div", { className: "col-span-6", children: [
              /* @__PURE__ */ jsx(
                "label",
                {
                  htmlFor: "name",
                  className: "block text-sm font-medium text-gray-700",
                  children: "Name"
                }
              ),
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "text",
                  name: "name",
                  id: "name",
                  value: data.name,
                  onChange: (e) => setData(
                    "name",
                    e.target.value
                  ),
                  className: "mt-1 block w-full rounded-md border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm",
                  placeholder: "e.g., Web Design, Mobile App, Branding"
                }
              ),
              errors.name && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.name })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "col-span-6", children: [
              /* @__PURE__ */ jsx(
                "label",
                {
                  htmlFor: "description",
                  className: "block text-sm font-medium text-gray-700",
                  children: "Description (Optional)"
                }
              ),
              /* @__PURE__ */ jsx(
                "textarea",
                {
                  id: "description",
                  name: "description",
                  rows: 3,
                  value: data.description,
                  onChange: (e) => setData(
                    "description",
                    e.target.value
                  ),
                  className: "mt-1 block w-full rounded-md border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm",
                  placeholder: "Brief description of what this tag represents"
                }
              ),
              errors.description && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.description })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "col-span-6", children: [
              /* @__PURE__ */ jsx("label", { className: "block text-sm font-medium text-gray-700", children: "Color" }),
              /* @__PURE__ */ jsxs("div", { className: "mt-2", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center space-x-3", children: [
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      type: "color",
                      value: data.color,
                      onChange: (e) => setData(
                        "color",
                        e.target.value
                      ),
                      className: "h-10 w-16 rounded-md border border-gray-300"
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      type: "text",
                      value: data.color,
                      onChange: (e) => setData(
                        "color",
                        e.target.value
                      ),
                      className: "block w-24 rounded-md border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm",
                      placeholder: "#3B82F6"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsx("div", { className: "mt-3 flex flex-wrap gap-2", children: colorPresets.map(
                  (color) => /* @__PURE__ */ jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setData(
                        "color",
                        color
                      ),
                      className: `h-8 w-8 rounded-full border-2 ${data.color === color ? "border-gray-900" : "border-gray-300"}`,
                      style: {
                        backgroundColor: color
                      }
                    },
                    color
                  )
                ) })
              ] }),
              errors.color && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.color })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "col-span-6", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center", children: [
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    id: "is_active",
                    name: "is_active",
                    type: "checkbox",
                    checked: data.is_active,
                    onChange: (e) => setData(
                      "is_active",
                      e.target.checked
                    ),
                    className: "h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                  }
                ),
                /* @__PURE__ */ jsx(
                  "label",
                  {
                    htmlFor: "is_active",
                    className: "ml-2 block text-sm text-gray-900",
                    children: "Active"
                  }
                )
              ] }),
              /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-gray-500", children: "Only active tags will be available for selection" })
            ] })
          ] }) })
        ] }) }),
        /* @__PURE__ */ jsxs("div", { className: "flex justify-end", children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              onClick: () => router.visit("/admin/portfolio-tags"),
              className: "mr-3 cursor-pointer rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "submit",
              disabled: processing,
              className: "inline-flex cursor-pointer justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none disabled:opacity-50",
              children: processing ? "Updating..." : "Update Tag"
            }
          )
        ] })
      ] })
    ] }) })
  ] });
};
const __vite_glob_0_17 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Edit
}, Symbol.toStringTag, { value: "Module" }));
const Index = ({ tags }) => {
  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this tag?")) {
      router.delete(`/admin/portfolio-tags/${id}`);
    }
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Head, { title: "Portfolio Tags" }),
    /* @__PURE__ */ jsx("div", { className: "min-h-screen bg-gray-50 py-6", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsx("div", { className: "mb-8", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h1", { className: "text-3xl font-bold text-gray-900", children: "Portfolio Tags" }),
          /* @__PURE__ */ jsx("p", { className: "mt-2 text-gray-600", children: "Manage tags for your portfolio cases" })
        ] }),
        /* @__PURE__ */ jsxs(
          Link$1,
          {
            href: "/admin/portfolio-tags/create",
            className: "inline-flex items-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none",
            children: [
              /* @__PURE__ */ jsx(PlusIcon, { className: "mr-2 h-4 w-4" }),
              "Create Tag"
            ]
          }
        )
      ] }) }),
      /* @__PURE__ */ jsxs("div", { className: "overflow-hidden bg-white shadow sm:rounded-md", children: [
        /* @__PURE__ */ jsx("ul", { className: "divide-y divide-gray-200", children: tags.data.map((tag) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between px-4 py-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center", children: [
            /* @__PURE__ */ jsx(
              "div",
              {
                className: "h-4 w-4 flex-shrink-0 rounded-full",
                style: {
                  backgroundColor: tag.color
                }
              }
            ),
            /* @__PURE__ */ jsxs("div", { className: "ml-4", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center", children: [
                /* @__PURE__ */ jsx("h3", { className: "text-sm font-medium text-gray-900", children: tag.name }),
                !tag.is_active && /* @__PURE__ */ jsx("span", { className: "ml-2 inline-flex items-center rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-800", children: "Inactive" })
              ] }),
              tag.description && /* @__PURE__ */ jsx("p", { className: "text-sm text-gray-500", children: tag.description }),
              /* @__PURE__ */ jsxs("p", { className: "text-xs text-gray-400", children: [
                "Slug: ",
                tag.slug
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center space-x-2", children: [
            /* @__PURE__ */ jsx(
              Link$1,
              {
                href: `/admin/portfolio-tags/${tag.id}/edit`,
                className: "text-indigo-600 hover:text-indigo-900",
                children: /* @__PURE__ */ jsx(PencilIcon, { className: "h-4 w-4" })
              }
            ),
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => handleDelete(tag.id),
                className: "cursor-pointer text-red-600 hover:text-red-900",
                children: /* @__PURE__ */ jsx(TrashIcon, { className: "h-4 w-4" })
              }
            )
          ] })
        ] }) }, tag.id)) }),
        tags.data.length === 0 && /* @__PURE__ */ jsxs("div", { className: "py-12 text-center", children: [
          /* @__PURE__ */ jsx(TagIcon, { className: "mx-auto h-12 w-12 text-gray-400" }),
          /* @__PURE__ */ jsx("h3", { className: "mt-2 text-sm font-medium text-gray-900", children: "No tags" }),
          /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-gray-500", children: "Get started by creating a new portfolio tag." }),
          /* @__PURE__ */ jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsxs(
            Link$1,
            {
              href: "/admin/portfolio-tags/create",
              className: "inline-flex items-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none",
              children: [
                /* @__PURE__ */ jsx(PlusIcon, { className: "mr-2 h-4 w-4" }),
                "Create Tag"
              ]
            }
          ) })
        ] })
      ] }),
      tags.links && tags.links.length > 3 && /* @__PURE__ */ jsx("div", { className: "mt-6 flex justify-center", children: /* @__PURE__ */ jsx("nav", { className: "flex space-x-2", children: tags.links.map((link, index) => /* @__PURE__ */ jsx(
        Link$1,
        {
          href: link.url || "#",
          className: `rounded-md px-3 py-2 text-sm ${link.active ? "bg-indigo-600 text-white" : "bg-white text-gray-700 hover:bg-gray-50"} ${!link.url ? "cursor-not-allowed opacity-50" : ""}`,
          dangerouslySetInnerHTML: {
            __html: link.label
          }
        },
        index
      )) }) })
    ] }) })
  ] });
};
const __vite_glob_0_18 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Index
}, Symbol.toStringTag, { value: "Module" }));
const AdminLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  const { url, auth } = usePage().props;
  const navigation = [
    {
      name: "Dashboard",
      href: "/admin",
      icon: HouseIcon,
      current: url === "/admin"
    },
    {
      name: "Articles",
      href: "/admin/articles",
      icon: ArticleIcon,
      current: url && url.startsWith("/admin/articles")
    },
    {
      name: "Authors",
      href: "/admin/authors",
      icon: UserIcon,
      current: url && url.startsWith("/admin/authors")
    },
    {
      name: "Blog Tags",
      href: "/admin/blog-tags",
      icon: TagIcon,
      current: url && url.startsWith("/admin/blog-tags")
    },
    {
      name: "Cases",
      href: "/admin/cases",
      icon: BriefcaseIcon,
      current: url && url.startsWith("/admin/cases")
    },
    {
      name: "Portfolio Tags",
      href: "/admin/portfolio-tags",
      icon: TagIcon,
      current: url && url.startsWith("/admin/portfolio-tags")
    },
    {
      name: "Contact Queries",
      href: "/admin/contact-queries",
      icon: ChatCircleIcon,
      current: url && url.startsWith("/admin/contact-queries")
    }
  ];
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-gray-50", children: [
    /* @__PURE__ */ jsxs(
      "div",
      {
        className: `fixed inset-0 z-50 lg:hidden ${sidebarOpen ? "block" : "hidden"}`,
        children: [
          /* @__PURE__ */ jsx(
            "div",
            {
              className: "bg-opacity-75 fixed inset-0 bg-gray-600",
              onClick: () => setSidebarOpen(false)
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "fixed inset-y-0 left-0 flex w-64 flex-col bg-white shadow-xl", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex h-16 items-center justify-between px-4", children: [
              /* @__PURE__ */ jsx("h1", { className: "text-xl font-semibold text-gray-900", children: "Admin Panel" }),
              /* @__PURE__ */ jsx(
                "button",
                {
                  type: "button",
                  className: "text-gray-400 hover:text-gray-600",
                  onClick: () => setSidebarOpen(false),
                  children: /* @__PURE__ */ jsx(XIcon, { className: "h-6 w-6" })
                }
              )
            ] }),
            /* @__PURE__ */ jsx("nav", { className: "flex-1 space-y-1 px-2 py-4", children: navigation.map((item) => /* @__PURE__ */ jsxs(
              Link$1,
              {
                href: item.href,
                onClick: () => setSidebarOpen(false),
                className: `group flex items-center rounded-md px-2 py-2 text-sm font-medium ${item.current ? "bg-gray-100 text-gray-900" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"}`,
                children: [
                  /* @__PURE__ */ jsx(item.icon, { className: "mr-3 h-6 w-6 flex-shrink-0" }),
                  item.name
                ]
              },
              item.name
            )) })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-grow flex-col overflow-y-auto border-r border-gray-200 bg-white pt-5 pb-4", children: [
      /* @__PURE__ */ jsx("div", { className: "flex flex-shrink-0 items-center px-4", children: /* @__PURE__ */ jsx("h1", { className: "text-xl font-semibold text-gray-900", children: "Admin Panel" }) }),
      /* @__PURE__ */ jsx("nav", { className: "mt-5 flex flex-1 flex-col divide-y divide-gray-200 overflow-y-auto", children: /* @__PURE__ */ jsx("div", { className: "space-y-1 px-2", children: navigation.map((item) => /* @__PURE__ */ jsxs(
        Link$1,
        {
          href: item.href,
          className: `group flex items-center rounded-md px-2 py-2 text-sm font-medium ${item.current ? "bg-gray-100 text-gray-900" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"}`,
          children: [
            /* @__PURE__ */ jsx(item.icon, { className: "mr-3 h-6 w-6 flex-shrink-0" }),
            item.name
          ]
        },
        item.name
      )) }) })
    ] }) }),
    /* @__PURE__ */ jsxs("div", { className: "flex flex-1 flex-col lg:pl-64", children: [
      /* @__PURE__ */ jsxs("div", { className: "sticky top-0 z-10 flex h-16 flex-shrink-0 bg-white shadow", children: [
        /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            className: "border-r border-gray-200 px-4 text-gray-500 focus:ring-2 focus:ring-indigo-500 focus:outline-none focus:ring-inset lg:hidden",
            onClick: () => setSidebarOpen(true),
            children: /* @__PURE__ */ jsx(ListIcon, { className: "h-6 w-6" })
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-1 justify-between px-4", children: [
          /* @__PURE__ */ jsx("div", { className: "flex flex-1" }),
          /* @__PURE__ */ jsx("div", { className: "ml-4 flex items-center md:ml-6", children: /* @__PURE__ */ jsxs("div", { className: "relative", ref: dropdownRef, children: [
            /* @__PURE__ */ jsxs(
              "button",
              {
                onClick: () => setUserDropdownOpen(!userDropdownOpen),
                className: "flex items-center rounded-md px-3 py-2 text-sm text-gray-700 hover:text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none",
                children: [
                  /* @__PURE__ */ jsxs("span", { className: "mr-2", children: [
                    "Welcome, ",
                    auth?.user?.name
                  ] }),
                  /* @__PURE__ */ jsx(CaretDownIcon, { className: "h-4 w-4" })
                ]
              }
            ),
            userDropdownOpen && /* @__PURE__ */ jsx("div", { className: "ring-opacity-5 absolute right-0 z-50 mt-2 w-48 rounded-md bg-white shadow-lg ring-1 ring-black", children: /* @__PURE__ */ jsxs("div", { className: "py-1", children: [
              /* @__PURE__ */ jsxs(
                Link$1,
                {
                  href: route(
                    "admin.profile.password"
                  ),
                  className: "flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100",
                  onClick: () => setUserDropdownOpen(false),
                  children: [
                    /* @__PURE__ */ jsx(KeyIcon, { className: "mr-3 h-4 w-4" }),
                    "Change Password"
                  ]
                }
              ),
              /* @__PURE__ */ jsxs(
                Link$1,
                {
                  href: "/admin/logout",
                  method: "post",
                  as: "button",
                  className: "flex w-full items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100",
                  onClick: () => setUserDropdownOpen(false),
                  children: [
                    /* @__PURE__ */ jsx(SignOutIcon, { className: "mr-3 h-4 w-4" }),
                    "Logout"
                  ]
                }
              )
            ] }) })
          ] }) })
        ] })
      ] }),
      /* @__PURE__ */ jsx("main", { className: "flex-1", children: /* @__PURE__ */ jsx("div", { className: "py-6", children: /* @__PURE__ */ jsx("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 md:px-8", children }) }) })
    ] })
  ] });
};
const ChangePassword = () => {
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { data, setData, post, processing, errors, reset } = useForm({
    current_password: "",
    password: "",
    password_confirmation: ""
  });
  const handleSubmit = (e) => {
    e.preventDefault();
    post(route("admin.profile.password.update"), {
      onSuccess: () => {
        reset();
      }
    });
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Head, { title: "Change Password" }),
    /* @__PURE__ */ jsx("div", { className: "py-12", children: /* @__PURE__ */ jsx("div", { className: "mx-auto max-w-7xl sm:px-6 lg:px-8", children: /* @__PURE__ */ jsx("div", { className: "overflow-hidden bg-white shadow-sm sm:rounded-lg", children: /* @__PURE__ */ jsxs("div", { className: "p-6 text-gray-900", children: [
      /* @__PURE__ */ jsxs("div", { className: "mb-6", children: [
        /* @__PURE__ */ jsx("h2", { className: "text-2xl font-bold text-gray-900", children: "Change Password" }),
        /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-gray-600", children: "Update your account password to keep your account secure." })
      ] }),
      /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx(
            "label",
            {
              htmlFor: "current_password",
              className: "block text-sm font-medium text-gray-700",
              children: "Current Password"
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "relative mt-1", children: [
            /* @__PURE__ */ jsx(
              "input",
              {
                type: showCurrentPassword ? "text" : "password",
                name: "current_password",
                id: "current_password",
                value: data.current_password,
                onChange: (e) => setData(
                  "current_password",
                  e.target.value
                ),
                className: `block w-full rounded-md border-gray-300 pr-10 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${errors.current_password ? "border-red-300" : ""}`,
                required: true
              }
            ),
            /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                className: "absolute inset-y-0 right-0 flex items-center pr-3",
                onClick: () => setShowCurrentPassword(
                  !showCurrentPassword
                ),
                children: showCurrentPassword ? /* @__PURE__ */ jsx(EyeSlashIcon, { className: "h-5 w-5 text-gray-400" }) : /* @__PURE__ */ jsx(EyeIcon, { className: "h-5 w-5 text-gray-400" })
              }
            )
          ] }),
          errors.current_password && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.current_password })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx(
            "label",
            {
              htmlFor: "password",
              className: "block text-sm font-medium text-gray-700",
              children: "New Password"
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "relative mt-1", children: [
            /* @__PURE__ */ jsx(
              "input",
              {
                type: showNewPassword ? "text" : "password",
                name: "password",
                id: "password",
                value: data.password,
                onChange: (e) => setData(
                  "password",
                  e.target.value
                ),
                className: `block w-full rounded-md border-gray-300 pr-10 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${errors.password ? "border-red-300" : ""}`,
                required: true
              }
            ),
            /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                className: "absolute inset-y-0 right-0 flex items-center pr-3",
                onClick: () => setShowNewPassword(
                  !showNewPassword
                ),
                children: showNewPassword ? /* @__PURE__ */ jsx(EyeSlashIcon, { className: "h-5 w-5 text-gray-400" }) : /* @__PURE__ */ jsx(EyeIcon, { className: "h-5 w-5 text-gray-400" })
              }
            )
          ] }),
          errors.password && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.password }),
          /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-gray-500", children: "Password must be at least 8 characters long." })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx(
            "label",
            {
              htmlFor: "password_confirmation",
              className: "block text-sm font-medium text-gray-700",
              children: "Confirm New Password"
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "relative mt-1", children: [
            /* @__PURE__ */ jsx(
              "input",
              {
                type: showConfirmPassword ? "text" : "password",
                name: "password_confirmation",
                id: "password_confirmation",
                value: data.password_confirmation,
                onChange: (e) => setData(
                  "password_confirmation",
                  e.target.value
                ),
                className: `block w-full rounded-md border-gray-300 pr-10 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${errors.password_confirmation ? "border-red-300" : ""}`,
                required: true
              }
            ),
            /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                className: "absolute inset-y-0 right-0 flex items-center pr-3",
                onClick: () => setShowConfirmPassword(
                  !showConfirmPassword
                ),
                children: showConfirmPassword ? /* @__PURE__ */ jsx(EyeSlashIcon, { className: "h-5 w-5 text-gray-400" }) : /* @__PURE__ */ jsx(EyeIcon, { className: "h-5 w-5 text-gray-400" })
              }
            )
          ] }),
          errors.password_confirmation && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.password_confirmation })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(
          "button",
          {
            type: "submit",
            disabled: processing,
            className: "inline-flex cursor-pointer justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none disabled:opacity-50",
            children: processing ? "Updating..." : "Update Password"
          }
        ) })
      ] })
    ] }) }) }) })
  ] });
};
ChangePassword.layout = (page) => /* @__PURE__ */ jsx(AdminLayout, { children: page });
const __vite_glob_0_19 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ChangePassword
}, Symbol.toStringTag, { value: "Module" }));
function BlogDetailSection({ article }) {
  if (!article) return null;
  const { image, date, title, content, author, read_time, blog_tag } = article;
  const tagName = blog_tag?.name || "Blog";
  return /* @__PURE__ */ jsx("section", { className: "flex w-full flex-col items-center px-4 py-12", children: /* @__PURE__ */ jsxs("div", { className: "w-full max-w-3xl", children: [
    /* @__PURE__ */ jsxs(ScrollReveal, { children: [
      /* @__PURE__ */ jsxs(
        Link$1,
        {
          href: "/blog",
          className: "mb-6 flex items-start text-sm font-medium text-gray-900",
          children: [
            /* @__PURE__ */ jsx(
              ArrowLeftIcon,
              {
                className: "mr-2 inline-block",
                size: 16,
                weight: "thin"
              }
            ),
            " ",
            "All articles"
          ]
        }
      ),
      /* @__PURE__ */ jsx("h1", { className: "tablet:text-5xl mb-4 text-4xl leading-tight font-bold text-gray-900", children: title })
    ] }),
    /* @__PURE__ */ jsxs(ScrollReveal, { className: "tablet:grid-cols-[fit-content(100%)_fit-content(100%)_fit-content(100%)_fit-content(100%)] mb-8 grid w-full grid-cols-[fit-content(100%)_fit-content(100%)] items-center justify-start gap-x-8 gap-y-3 rounded-xl bg-gray-50 px-6 py-5", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex w-full items-center gap-2", children: [
        author?.image ? /* @__PURE__ */ jsx(
          "img",
          {
            src: author.image,
            alt: author.name,
            className: "h-6 w-6 rounded-full object-cover",
            onError: (e) => {
              e.target.style.display = "none";
            }
          }
        ) : /* @__PURE__ */ jsx("div", { className: "flex h-6 w-6 items-center justify-center rounded-full bg-gray-300", children: /* @__PURE__ */ jsx("span", { className: "text-xs text-gray-600", children: author?.name?.charAt(0)?.toUpperCase() || "?" }) }),
        /* @__PURE__ */ jsx("span", { className: "text-sm font-medium text-gray-900", children: author?.name || "Unknown Author" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex w-full items-center gap-2 text-sm text-gray-600", children: [
        /* @__PURE__ */ jsx(
          ClockIcon,
          {
            weight: "duotone",
            size: 20,
            className: "inline-block"
          }
        ),
        read_time
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex w-full items-center gap-2 text-sm text-gray-600", children: [
        /* @__PURE__ */ jsx(
          CalendarBlankIcon,
          {
            weight: "duotone",
            size: 20,
            className: "inline-block"
          }
        ),
        date
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex w-full items-center gap-2 text-sm text-gray-600", children: [
        /* @__PURE__ */ jsx(
          TagIcon,
          {
            weight: "duotone",
            size: 20,
            className: "inline-block"
          }
        ),
        tagName
      ] })
    ] }),
    /* @__PURE__ */ jsx(ScrollReveal, { children: /* @__PURE__ */ jsx(
      "img",
      {
        src: image,
        alt: title,
        className: "mx-auto mb-10 h-[480px] w-full max-w-[762px] rounded-[12px] object-cover",
        style: { aspectRatio: "762/480" }
      }
    ) }),
    /* @__PURE__ */ jsx(ScrollReveal, { className: "space-y-4 text-base leading-relaxed text-gray-700", children: (() => {
      if (!content) {
        return /* @__PURE__ */ jsx("p", { children: "No content available." });
      }
      if (typeof content === "string") {
        if (content.includes("<") && content.includes(">")) {
          return /* @__PURE__ */ jsx(
            "div",
            {
              dangerouslySetInnerHTML: {
                __html: content
              },
              className: "prose prose-sm max-w-none"
            },
            "html-content"
          );
        }
        return content.split("\n\n").map((paragraph, i) => /* @__PURE__ */ jsx("p", { children: paragraph.trim() }, i));
      }
      if (!Array.isArray(content)) {
        return /* @__PURE__ */ jsx("p", { children: "Content format not supported." });
      }
      return content.map((block, i) => {
        if (typeof block === "string") {
          return /* @__PURE__ */ jsx("p", { children: block }, i);
        }
        switch (block.type) {
          case "paragraph":
            return /* @__PURE__ */ jsx("p", { children: block.content }, i);
          case "heading":
            return /* @__PURE__ */ jsx(
              "h2",
              {
                className: "mt-8 mb-4 text-2xl font-bold text-gray-900",
                children: block.content
              },
              i
            );
          case "list":
            const listItems = block.content.split("\n").filter((item) => item.trim());
            return /* @__PURE__ */ jsx(
              "ul",
              {
                className: "list-inside list-disc space-y-2",
                children: listItems.map((item, idx) => /* @__PURE__ */ jsx("li", { children: item.trim() }, idx))
              },
              i
            );
          case "quote":
            return /* @__PURE__ */ jsx(
              "blockquote",
              {
                className: "my-6 border-l-4 border-gray-300 pl-4 text-gray-600 italic",
                children: block.content
              },
              i
            );
          default:
            return /* @__PURE__ */ jsx("p", { children: block.content || block }, i);
        }
      });
    })() })
  ] }) });
}
const ArticleBlogCard = ({
  image,
  date,
  tag,
  blog_tag,
  title,
  excerpt,
  href = "#",
  cardClassName = "",
  imgClassName = ""
}) => {
  const tagName = tag || blog_tag?.name || "Blog";
  return /* @__PURE__ */ jsxs(
    "div",
    {
      className: `group relative flex flex-col overflow-hidden rounded-[24px] bg-white transition-transform duration-300 hover:-translate-y-2 ${cardClassName}`,
      children: [
        /* @__PURE__ */ jsx(
          "img",
          {
            src: image,
            alt: title,
            className: `object-cover ${imgClassName}`
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-1 flex-col px-4 py-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "mb-3 flex items-center gap-3", children: [
            /* @__PURE__ */ jsx("span", { className: "text-sm text-gray-500", children: date }),
            /* @__PURE__ */ jsx("span", { className: "rounded-full bg-gray-100 px-3 py-0.5 text-xs font-medium text-gray-900", children: tagName })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "font-roboto mb-2 text-[22px] leading-7 font-bold text-gray-900", children: title }),
          /* @__PURE__ */ jsx("div", { className: "font-roboto text-base leading-6 text-gray-600", children: excerpt })
        ] }),
        /* @__PURE__ */ jsx(
          Link$1,
          {
            href,
            className: "absolute inset-0 z-10",
            tabIndex: "-1",
            "aria-label": title
          }
        )
      ]
    }
  );
};
const BlogGridSection = ({
  articles = [],
  title = "Latest Guides & News Articles",
  subtitle = "Stay informed with the latest guides and news.",
  className = ""
}) => {
  if (!articles.length) return null;
  return /* @__PURE__ */ jsxs(
    "section",
    {
      className: `font-roboto mx-auto w-full max-w-[1200px] px-4 py-20 ${className}`,
      children: [
        /* @__PURE__ */ jsx("div", { className: "mb-10 flex w-full justify-center", children: /* @__PURE__ */ jsx("div", { className: "h-px w-3/4 bg-gray-200" }) }),
        /* @__PURE__ */ jsxs(ScrollReveal, { children: [
          /* @__PURE__ */ jsx("h2", { className: "tablet:text-4xl tablet:font-bold mb-2 text-center text-2xl leading-[56px] text-gray-900", children: title }),
          /* @__PURE__ */ jsx("p", { className: "tablet:text-lg mb-12 text-center text-base text-gray-500", children: subtitle })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "tablet:grid-cols-3 grid grid-cols-1 justify-center gap-8", children: articles.map((article, idx) => /* @__PURE__ */ jsx(ScrollReveal, { children: /* @__PURE__ */ jsx("div", { className: "flex justify-center", children: /* @__PURE__ */ jsx("div", { className: "w-[368px]", children: /* @__PURE__ */ jsx(
          ArticleBlogCard,
          {
            ...article,
            readTime: article.read_time,
            cardClassName: "max-w-[368px] w-full",
            imgClassName: "w-[368px] h-[256.5px] rounded-[24px] object-cover",
            href: `/blog/${encodeURIComponent(article.slug)}`
          }
        ) }) }) }, article.id)) })
      ]
    }
  );
};
function BlogDetailDynamic({
  article,
  seoData,
  latestArticles = []
}) {
  if (!article) {
    return /* @__PURE__ */ jsxs("div", { className: "flex min-h-[60vh] flex-col items-center justify-center", children: [
      /* @__PURE__ */ jsx("h2", { className: "mb-4 text-2xl font-bold", children: "Blog not found" }),
      /* @__PURE__ */ jsx(Link$1, { href: route$1("blog"), className: "text-blue-600 underline", children: "Back to all articles" })
    ] });
  }
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      SeoHead,
      {
        title: seoData?.meta?.title,
        description: seoData?.meta?.content,
        keywords: seoData?.meta?.keywords,
        canonical: seoData?.meta?.canonical,
        ogTitle: seoData?.meta?.["og:title"],
        ogDescription: seoData?.meta?.["og:description"],
        ogImage: seoData?.meta?.["og:image"],
        ogUrl: seoData?.meta?.["og:url"],
        ogType: seoData?.meta?.["og:type"],
        twitterTitle: seoData?.meta?.["twitter:title"],
        twitterDescription: seoData?.meta?.["twitter:description"],
        twitterImage: seoData?.meta?.["twitter:image"],
        structuredData: seoData?.structuredData
      }
    ),
    /* @__PURE__ */ jsx(BlogDetailSection, { article }),
    /* @__PURE__ */ jsx(
      BlogGridSection,
      {
        articles: latestArticles,
        title: "Latest Articles",
        subtitle: "Stay informed with the latest guides and news.",
        className: "mt-20 bg-white"
      }
    )
  ] });
}
const __vite_glob_0_20 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: BlogDetailDynamic
}, Symbol.toStringTag, { value: "Module" }));
const DiscoverSection = ({ articles = [] }) => {
  const featuredArticles = articles.filter((article) => article.is_featured).slice(0, 2);
  return /* @__PURE__ */ jsxs("section", { className: "mx-auto w-full max-w-[1200px] px-4 pt-16", children: [
    /* @__PURE__ */ jsx(ScrollReveal, { children: /* @__PURE__ */ jsxs("h2", { className: "tablet:text-4xl tablet:font-bold mb-12 text-center text-2xl leading-[56px] text-gray-900", children: [
      "Discover articles and",
      /* @__PURE__ */ jsx("br", {}),
      "tutorials to help you build",
      /* @__PURE__ */ jsx("br", {}),
      "better."
    ] }) }),
    /* @__PURE__ */ jsx("div", { className: "flex flex-wrap justify-center gap-8", children: featuredArticles.map((article, idx) => /* @__PURE__ */ jsx(
      ScrollReveal,
      {
        delay: idx * 0.1,
        className: "box-border max-w-[564px] min-w-[280px] flex-1",
        children: /* @__PURE__ */ jsx(
          ArticleBlogCard,
          {
            imgClassName: "rounded-[24px]",
            ...article,
            readTime: article.read_time,
            href: `/blog/${encodeURIComponent(article.slug)}`
          }
        )
      },
      article.id
    )) })
  ] });
};
const Blogs = ({ articles = [], seoData }) => {
  const featuredArticles = articles.filter((article) => article.is_featured).slice(0, 2);
  const featuredArticleIds = featuredArticles.map((article) => article.id);
  const nonFeaturedArticles = articles.filter(
    (article) => !featuredArticleIds.includes(article.id)
  );
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      SeoHead,
      {
        title: seoData?.meta?.title,
        description: seoData?.meta?.description,
        keywords: seoData?.meta?.keywords,
        canonical: seoData?.meta?.canonical,
        ogTitle: seoData?.meta?.["og:title"],
        ogDescription: seoData?.meta?.["og:description"],
        ogImage: seoData?.meta?.["og:image"],
        ogUrl: seoData?.meta?.["og:url"],
        ogType: seoData?.meta?.["og:type"],
        twitterTitle: seoData?.meta?.["twitter:title"],
        twitterDescription: seoData?.meta?.["twitter:description"],
        twitterImage: seoData?.meta?.["twitter:image"],
        structuredData: seoData?.structuredData
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "bg-white", children: [
      /* @__PURE__ */ jsx(DiscoverSection, { articles }),
      /* @__PURE__ */ jsx(BlogGridSection, { articles: nonFeaturedArticles })
    ] })
  ] });
};
const __vite_glob_0_21 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Blogs
}, Symbol.toStringTag, { value: "Module" }));
const CaseCard = ({ title, img, tag, url }) => /* @__PURE__ */ jsx(
  Link$1,
  {
    href: url,
    className: "group relative mb-2 flex h-full w-full flex-col items-center rounded-2xl bg-[#f6f7fa] p-6 shadow-sm transition-all duration-300 hover:scale-[1.025] hover:cursor-pointer focus:ring-2 focus:ring-[#ff6400] focus:ring-offset-2 focus:outline-none",
    style: { minHeight: 420 },
    tabIndex: 0,
    onClick: (e) => {
      e.currentTarget.focus({ preventScroll: true });
    },
    children: /* @__PURE__ */ jsxs(ScrollReveal, { children: [
      /* @__PURE__ */ jsx(
        "div",
        {
          className: "mb-6 flex w-full items-center justify-center overflow-hidden rounded-2xl",
          style: {
            background: "#23402C"
          },
          children: /* @__PURE__ */ jsx(
            "img",
            {
              src: img,
              alt: title,
              className: "pointer-events-none size-full rounded-[inherit] object-cover object-center",
              style: { maxWidth: 532, maxHeight: 322.422 }
            }
          )
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "flex w-full items-center justify-between text-left", children: [
        /* @__PURE__ */ jsx("h3", { className: "pointer-events-none mb-3 text-xl font-semibold text-gray-900", children: title }),
        /* @__PURE__ */ jsx(
          ArrowUpRightIcon,
          {
            className: "tablet:opacity-0 tablet:-translate-x-2 tablet:translate-y-2 tablet:group-hover:opacity-100 tablet:group-hover:translate-x-0 tablet:group-hover:translate-y-0 tablet:transition-all tablet:duration-300 pointer-events-none opacity-100",
            size: 32
          }
        )
      ] }),
      /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-2", children: tag && /* @__PURE__ */ jsx("span", { className: "pointer-events-none rounded-full border border-gray-300 bg-white px-4 py-1 text-sm font-medium text-gray-700", children: tag }) }),
      /* @__PURE__ */ jsx(
        "span",
        {
          className: "absolute inset-0",
          "aria-hidden": "true",
          tabIndex: -1
        }
      )
    ] })
  }
);
const ProjectShowcase$1 = ({ cases }) => /* @__PURE__ */ jsx("section", { className: "desktop:px-0 bg-white px-8 pb-24", children: /* @__PURE__ */ jsx("div", { className: "tablet:grid-cols-2 mx-auto grid max-w-6xl grid-cols-1 gap-8", children: cases.map((item) => /* @__PURE__ */ jsx(CaseCard, { ...item }, item.title)) }) });
const CaseDetail = ({ caseDetail = caseDetail, cases = [], seoData }) => {
  const [carouselOpen, setCarouselOpen] = useState(false);
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  useEffect(() => {
    const checkTouch = () => {
      setIsTouchDevice(
        "ontouchstart" in window || navigator.maxTouchPoints > 0 || navigator.msMaxTouchPoints > 0
      );
    };
    checkTouch();
  }, []);
  const carouselRef = useRef(null);
  const mouseInWindow = useRef(true);
  const touchStartX = useRef(null);
  const openCarousel = (idx) => {
    setCarouselIdx(idx);
    setCarouselOpen(true);
    setShowControls(true);
  };
  const closeCarousel = () => {
    setCarouselOpen(false);
  };
  useEffect(() => {
    if (!carouselOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") closeCarousel();
      if (e.key === "ArrowLeft" && carouselIdx > 0)
        setCarouselIdx((i) => i - 1);
      if (e.key === "ArrowRight" && carouselIdx < caseDetail.images.length - 1)
        setCarouselIdx((i) => i + 1);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [carouselOpen, carouselIdx, caseDetail.images.length]);
  useEffect(() => {
    if (!carouselOpen || isTouchDevice) return;
    let fadeTimeout = null;
    const handleMouse = (e) => {
      if (e.type === "mouseout" && !e.relatedTarget && !e.toElement) {
        mouseInWindow.current = false;
        fadeTimeout = setTimeout(() => {
          setShowControls(false);
        }, 200);
      } else if (e.type === "mouseover") {
        setShowControls(true);
        mouseInWindow.current = true;
        if (fadeTimeout) clearTimeout(fadeTimeout);
      }
    };
    window.addEventListener("mouseout", handleMouse);
    window.addEventListener("mouseover", handleMouse);
    return () => {
      window.removeEventListener("mouseout", handleMouse);
      window.removeEventListener("mouseover", handleMouse);
      if (fadeTimeout) clearTimeout(fadeTimeout);
    };
  }, [carouselOpen, isTouchDevice]);
  const handleTouchStart = (e) => {
    if (e.touches.length === 1) {
      touchStartX.current = e.touches[0].clientX;
    }
  };
  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const dx = touchEndX - touchStartX.current;
    if (Math.abs(dx) > 50) {
      if (dx > 0 && carouselIdx > 0) setCarouselIdx((i) => i - 1);
      if (dx < 0 && carouselIdx < caseDetail.images.length - 1)
        setCarouselIdx((i) => i + 1);
    }
    touchStartX.current = null;
  };
  useEffect(() => {
    if (carouselOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [carouselOpen]);
  const CarouselModal = () => {
    const controlsShouldShow = showControls;
    return /* @__PURE__ */ jsxs(
      "div",
      {
        ref: carouselRef,
        className: "bg-opacity-100 fixed inset-0 z-50 flex items-center justify-center bg-black transition-all duration-300",
        style: {
          minHeight: "100vh",
          minWidth: "100vw"
        },
        onTouchStart: handleTouchStart,
        onTouchEnd: handleTouchEnd,
        children: [
          /* @__PURE__ */ jsxs(
            "div",
            {
              className: "pointer-events-none fixed inset-0 z-50",
              style: {
                opacity: controlsShouldShow ? 1 : 0,
                transition: "opacity 300ms ease-in-out",
                willChange: "opacity"
              },
              children: [
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    "aria-label": "Close",
                    onClick: closeCarousel,
                    className: "pointer-events-auto absolute top-6 right-8 cursor-pointer rounded-full bg-[rgb(52,52,52)] p-3 text-3xl text-white transition-colors duration-150 hover:bg-[rgb(105,105,105)] focus:outline-none",
                    style: { zIndex: 20 },
                    children: /* @__PURE__ */ jsx(XIcon, { size: 16, weight: "bold" })
                  }
                ),
                !isTouchDevice && carouselIdx > 0 && /* @__PURE__ */ jsx(
                  "button",
                  {
                    "aria-label": "Previous image",
                    onClick: () => setCarouselIdx((i) => i - 1),
                    className: "pointer-events-auto absolute top-1/2 left-8 -translate-y-1/2 cursor-pointer rounded-full bg-[rgb(52,52,52)] p-3 text-5xl font-light text-white transition-colors duration-150 hover:bg-[rgb(105,105,105)] focus:outline-none",
                    style: { zIndex: 20 },
                    children: /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx(CaretLeftIcon, { weight: "bold", size: 16 }) })
                  }
                ),
                !isTouchDevice && carouselIdx < caseDetail.images.length - 1 && /* @__PURE__ */ jsx(
                  "button",
                  {
                    "aria-label": "Next image",
                    onClick: () => setCarouselIdx((i) => i + 1),
                    className: "pointer-events-auto absolute top-1/2 right-8 -translate-y-1/2 cursor-pointer rounded-full bg-[rgb(52,52,52)] p-3 text-5xl font-light text-white transition-colors duration-150 hover:bg-[rgb(105,105,105)] focus:outline-none",
                    style: { zIndex: 20 },
                    children: /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx(CaretRightIcon, { weight: "bold", size: 16 }) })
                  }
                ),
                /* @__PURE__ */ jsxs(
                  "div",
                  {
                    className: "pointer-events-auto absolute bottom-0 left-0 flex w-full cursor-pointer items-end bg-gradient-to-t from-black/60 to-transparent px-8 pt-10 pb-6",
                    style: { minHeight: 90 },
                    children: [
                      /* @__PURE__ */ jsx("div", { className: "my-auto mr-4 flex items-center", children: /* @__PURE__ */ jsx(
                        "img",
                        {
                          src: caseDetail.logo,
                          alt: caseDetail.companyName,
                          className: "h-14 w-14 rounded-xs object-cover shadow-lg",
                          style: { minWidth: 56, minHeight: 56 }
                        }
                      ) }),
                      /* @__PURE__ */ jsxs(
                        "div",
                        {
                          className: "my-auto flex flex-col justify-center text-base font-bold text-white",
                          style: { minWidth: 180 },
                          children: [
                            /* @__PURE__ */ jsx("span", { className: "text-lg font-semibold tracking-wide", children: caseDetail.companyName }),
                            /* @__PURE__ */ jsx("span", { className: "mt-1 text-xs font-light opacity-80", children: caseDetail.projectName })
                          ]
                        }
                      )
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsx(
            "div",
            {
              className: "flex h-full w-full flex-col items-center justify-center",
              style: { minHeight: "100vh", minWidth: "100vw" },
              children: /* @__PURE__ */ jsx(
                "img",
                {
                  src: caseDetail.images[carouselIdx],
                  alt: `Case image ${carouselIdx + 1}`,
                  className: "aspect-square size-full object-contain shadow-none transition-all duration-300",
                  style: {
                    background: "transparent",
                    margin: "0 auto"
                  }
                }
              )
            }
          )
        ]
      }
    );
  };
  return /* @__PURE__ */ jsxs(React.Fragment, { children: [
    /* @__PURE__ */ jsx(
      SeoHead,
      {
        title: seoData?.meta?.title,
        description: seoData?.meta?.description,
        keywords: seoData?.meta?.keywords,
        canonical: seoData?.meta?.canonical,
        ogTitle: seoData?.meta?.["og:title"],
        ogDescription: seoData?.meta?.["og:description"],
        ogImage: seoData?.meta?.["og:image"],
        ogUrl: seoData?.meta?.["og:url"],
        ogType: seoData?.meta?.["og:type"],
        twitterTitle: seoData?.meta?.["twitter:title"],
        twitterDescription: seoData?.meta?.["twitter:description"],
        twitterImage: seoData?.meta?.["twitter:image"],
        structuredData: seoData?.structuredData
      }
    ),
    carouselOpen && /* @__PURE__ */ jsx(CarouselModal, {}),
    /* @__PURE__ */ jsxs("div", { className: "mx-auto flex min-h-screen w-full max-w-5xl flex-col items-center bg-white", children: [
      /* @__PURE__ */ jsxs("div", { className: "w-full max-w-6xl", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex w-fit items-center space-x-4 px-2 pb-6 lg:px-0", children: [
          /* @__PURE__ */ jsx("div", { className: "flex size-10 items-center justify-center rounded-[50%] bg-transparent shadow-lg", children: /* @__PURE__ */ jsx(
            "img",
            {
              src: caseDetail.logo,
              alt: caseDetail.companyName,
              className: "size-10 rounded-[50%] object-contain"
            }
          ) }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h1", { className: "text-base leading-none font-bold text-gray-900", children: caseDetail.companyName }),
            /* @__PURE__ */ jsx("p", { className: "mt-1.5 text-sm leading-none text-gray-600", children: caseDetail.projectName })
          ] })
        ] }),
        /* @__PURE__ */ jsx(
          "div",
          {
            className: "flex flex-col",
            style: { fontSize: 0, lineHeight: 0 },
            children: caseDetail.images.map((img, idx) => /* @__PURE__ */ jsx(
              "img",
              {
                src: img,
                alt: `Case image ${idx + 1}`,
                className: "w-full cursor-zoom-in object-contain",
                style: {
                  display: "block",
                  margin: 0,
                  padding: 0,
                  border: 0,
                  verticalAlign: "top"
                },
                onClick: () => openCarousel(idx)
              },
              idx
            ))
          }
        )
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "mx-auto mt-12 w-full max-w-6xl", children: [
        /* @__PURE__ */ jsx("h2", { className: "mb-6 text-2xl font-bold text-[#2d2318]", children: "More cases" }),
        /* @__PURE__ */ jsx(ProjectShowcase$1, { cases })
      ] })
    ] })
  ] });
};
const __vite_glob_0_22 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: CaseDetail
}, Symbol.toStringTag, { value: "Module" }));
const CasesIntro = () => /* @__PURE__ */ jsx(ScrollReveal, { children: /* @__PURE__ */ jsx("section", { className: "desktop:px-0 bg-white px-2 py-24", children: /* @__PURE__ */ jsxs("div", { className: "tablet:px-0 tablet:justify-between tablet:flex-row tablet:items-start mx-auto mb-14 flex max-w-6xl flex-col items-start justify-center gap-8 px-8", children: [
  /* @__PURE__ */ jsx("h2", { className: "tablet:mb-0 tablet:w-1/2 tablet:text-4xl tablet:font-bold mb-6 w-full text-left text-2xl text-gray-900", children: "Case Studies" }),
  /* @__PURE__ */ jsx("p", { className: "tablet:w-1/2 w-full max-w-[420px] text-left tablet:text-lg text-base text-[rgb(56,56,56)]", children: "Discover the innovative marketing strategies that set Neutra apart, driving success in the digital landscape." })
] }) }) });
const Cases = ({ seoData, cases = [] }) => {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      SeoHead,
      {
        title: seoData?.meta?.title,
        description: seoData?.meta?.description,
        keywords: seoData?.meta?.keywords,
        canonical: seoData?.meta?.canonical,
        ogTitle: seoData?.meta?.["og:title"],
        ogDescription: seoData?.meta?.["og:description"],
        ogImage: seoData?.meta?.["og:image"],
        ogUrl: seoData?.meta?.["og:url"],
        ogType: seoData?.meta?.["og:type"],
        twitterTitle: seoData?.meta?.["twitter:title"],
        twitterDescription: seoData?.meta?.["twitter:description"],
        twitterImage: seoData?.meta?.["twitter:image"],
        structuredData: seoData?.structuredData
      }
    ),
    /* @__PURE__ */ jsx(CasesIntro, {}),
    /* @__PURE__ */ jsx(ProjectShowcase$1, { cases }),
    /* @__PURE__ */ jsx(FaqsSection, {})
  ] });
};
const __vite_glob_0_23 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Cases
}, Symbol.toStringTag, { value: "Module" }));
const ContactCard = ({
  icon,
  title,
  description,
  address,
  protocol = "",
  cardClassName = ""
}) => /* @__PURE__ */ jsxs(
  ScrollReveal,
  {
    className: `flex flex-1 flex-col rounded-[24px] border border-[#F5F6F9] bg-white p-6 shadow-sm ${cardClassName}`,
    children: [
      /* @__PURE__ */ jsx("div", { className: "mb-4", children: icon }),
      /* @__PURE__ */ jsx("h5", { className: "mb-1 text-lg font-normal text-gray-900", children: title }),
      /* @__PURE__ */ jsx("p", { className: "mb-4 w-full text-sm text-gray-500", children: description }),
      /* @__PURE__ */ jsx("hr", { className: "border-[#e6e6e6] w-full" }),
      protocol ? /* @__PURE__ */ jsx(
        "a",
        {
          href: `${protocol}:${address}`,
          className: "pt-6 text-sm break-words text-gray-900",
          children: address
        }
      ) : /* @__PURE__ */ jsx("address", { className: "pt-6 text-sm break-words text-gray-900 not-italic", children: address })
    ]
  }
);
const Contact = ({ seoData }) => {
  const { data, setData, post, processing, errors, reset } = useForm({
    name: "",
    company_name: "",
    phone_number: "",
    email: "",
    message: ""
  });
  const handleSubmit = (e) => {
    e.preventDefault();
    post("/contact", {
      onSuccess: () => {
        reset();
        toast.success(
          "Thank you for contacting us!\nWe will get back to you shortly!"
        );
      }
    });
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      SeoHead,
      {
        title: seoData?.meta?.title,
        description: seoData?.meta?.description,
        keywords: seoData?.meta?.keywords,
        canonical: seoData?.meta?.canonical,
        ogTitle: seoData?.meta?.["og:title"],
        ogDescription: seoData?.meta?.["og:description"],
        ogImage: seoData?.meta?.["og:image"],
        ogUrl: seoData?.meta?.["og:url"],
        ogType: seoData?.meta?.["og:type"],
        twitterTitle: seoData?.meta?.["twitter:title"],
        twitterDescription: seoData?.meta?.["twitter:description"],
        twitterImage: seoData?.meta?.["twitter:image"],
        structuredData: seoData?.structuredData
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "flex min-h-screen w-full flex-col items-center bg-white px-2 py-12", children: [
      /* @__PURE__ */ jsxs(ScrollReveal, { className: "mb-10 flex flex-col items-center", children: [
        /* @__PURE__ */ jsx("span", { className: "mb-4 rounded-full bg-[#ff6400] px-4 py-1 text-sm tracking-widest text-white", children: "PANDA CONTACT" }),
        /* @__PURE__ */ jsx("h1", { className: "tablet:text-4xl tablet:font-bold mb-4 text-center text-2xl text-gray-900", children: "Get in touch with us today!" }),
        /* @__PURE__ */ jsx("p", { className: "tablet:text-lg max-w-xl text-center text-base text-gray-500", children: "Contact our sales and support teams for demos, onboarding assistance, or any product inquiries." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "tablet:flex-row mx-auto mb-12 flex w-full max-w-5xl flex-col gap-6 px-6", children: [
        /* @__PURE__ */ jsx(
          ContactCard,
          {
            icon: /* @__PURE__ */ jsx(
              ChatsIcon,
              {
                size: 32,
                weight: "duotone",
                className: "text-gray-900"
              }
            ),
            title: "Message us",
            description: "Send us an email and our team will respond promptly to assist you with your inquiry.",
            address: "info@pandapatronage.com",
            protocol: "mailto",
            cardClassName: "border-[8px] w-full"
          }
        ),
        /* @__PURE__ */ jsx(
          ContactCard,
          {
            icon: /* @__PURE__ */ jsx(
              PhoneCallIcon,
              {
                size: 32,
                weight: "duotone",
                className: "text-gray-900"
              }
            ),
            title: "Call us",
            description: "Let's have a chat – there's nothing quite like talking to another person.",
            address: "+92 319 000 8924",
            protocol: "tel",
            cardClassName: "border-[8px] w-full"
          }
        ),
        /* @__PURE__ */ jsx(
          ContactCard,
          {
            icon: /* @__PURE__ */ jsx(
              MapPinIcon,
              {
                size: 32,
                weight: "duotone",
                className: "text-gray-900"
              }
            ),
            title: "Address",
            description: "We'd be delighted to welcome you to our Head Office.",
            address: "Karachi, Pakistan",
            cardClassName: "border-[8px] w-full"
          }
        )
      ] }),
      /* @__PURE__ */ jsxs(ScrollReveal, { className: "tablet:flex-row flex w-full max-w-6xl flex-col justify-between gap-8 rounded-3xl border-10 border-[#F5F6F9] bg-white p-8 shadow-sm", children: [
        /* @__PURE__ */ jsxs("div", { className: "tablet:mb-0 mb-6 flex flex-1 flex-col", children: [
          /* @__PURE__ */ jsx("div", { className: "mb-3 flex items-center", children: /* @__PURE__ */ jsx(
            RocketIcon,
            {
              size: 32,
              weight: "duotone",
              className: "mr-3 text-gray-900"
            }
          ) }),
          /* @__PURE__ */ jsx("div", { className: "mb-3 flex items-center", children: /* @__PURE__ */ jsx("span", { className: "text-2xl font-normal text-gray-900", children: "Feel free to send our friendly team a message" }) }),
          /* @__PURE__ */ jsx("div", { className: "mb-3 text-sm text-[#383838]", children: "Message us using our online chat system for quick and efficient support." }),
          /* @__PURE__ */ jsxs("div", { className: "mt-2 flex flex-wrap gap-4 text-sm text-[#313131]", children: [
            /* @__PURE__ */ jsx("span", { children: "Free 7-day trial" }),
            /* @__PURE__ */ jsx("span", { children: "No credit card required" }),
            /* @__PURE__ */ jsx("span", { children: "Cancel anytime" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs(
          "form",
          {
            onSubmit: handleSubmit,
            className: "tablet:ml-auto flex w-full max-w-[420px] flex-col gap-4",
            children: [
              /* @__PURE__ */ jsxs("div", { className: "w-full", children: [
                /* @__PURE__ */ jsx("label", { className: "mb-2 block text-sm font-normal text-black", children: "Name" }),
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    name: "name",
                    type: "text",
                    placeholder: "Panda Patronage",
                    value: data.name,
                    onChange: (e) => setData("name", e.target.value),
                    required: true,
                    className: `w-full rounded-lg bg-[#F5F6F9] px-4 py-2 text-sm text-gray-900 focus:ring-2 focus:ring-[rgb(255,108,10)] focus:outline-none ${errors.name ? "border border-red-300" : ""}`
                  }
                ),
                errors.name && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.name })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "flex gap-4", children: [
                /* @__PURE__ */ jsxs("div", { className: "tablet:w-full w-1/2", children: [
                  /* @__PURE__ */ jsx("label", { className: "mb-2 block text-sm font-normal text-black", children: "Company Name" }),
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      name: "company_name",
                      type: "text",
                      placeholder: "Panda Patronage",
                      value: data.company_name,
                      onChange: (e) => setData("company_name", e.target.value),
                      required: true,
                      className: `w-full rounded-lg bg-[#F5F6F9] px-4 py-2 text-sm text-gray-900 focus:ring-2 focus:ring-[rgb(255,108,10)] focus:outline-none ${errors.company_name ? "border border-red-300" : ""}`
                    }
                  ),
                  errors.company_name && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.company_name })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "tablet:w-full w-1/2", children: [
                  /* @__PURE__ */ jsx("label", { className: "mb-2 block text-sm font-normal text-black", children: "Phone Number" }),
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      name: "phone_number",
                      type: "text",
                      placeholder: "+92 319 0008924",
                      value: data.phone_number,
                      onChange: (e) => setData("phone_number", e.target.value),
                      required: true,
                      className: `w-full rounded-lg bg-[#F5F6F9] px-4 py-2 text-sm text-gray-900 focus:ring-2 focus:ring-[rgb(255,108,10)] focus:outline-none ${errors.phone_number ? "border border-red-300" : ""}`
                    }
                  ),
                  errors.phone_number && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.phone_number })
                ] })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "w-full", children: [
                /* @__PURE__ */ jsx("label", { className: "mb-2 block text-sm font-normal text-black", children: "Email Address" }),
                /* @__PURE__ */ jsx(
                  "input",
                  {
                    name: "email",
                    type: "email",
                    placeholder: "Info@pandapatronage.com",
                    value: data.email,
                    onChange: (e) => setData("email", e.target.value),
                    required: true,
                    className: `w-full rounded-lg bg-[#F5F6F9] px-4 py-2 text-sm text-gray-900 focus:ring-2 focus:ring-[rgb(255,108,10)] focus:outline-none ${errors.email ? "border border-red-300" : ""}`
                  }
                ),
                errors.email && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.email })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "w-full", children: [
                /* @__PURE__ */ jsx("label", { className: "mb-2 block text-sm font-normal text-black", children: "Description" }),
                /* @__PURE__ */ jsx(
                  "textarea",
                  {
                    name: "message",
                    placeholder: "How may we best assist you?",
                    value: data.message,
                    onChange: (e) => setData("message", e.target.value),
                    required: true,
                    className: `h-32 w-full rounded-lg bg-[#F5F6F9] px-4 py-2 text-sm text-gray-900 focus:ring-2 focus:ring-[rgb(255,108,10)] focus:outline-none ${errors.message ? "border border-red-300" : ""}`
                  }
                ),
                errors.message && /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-red-600", children: errors.message })
              ] }),
              /* @__PURE__ */ jsx(
                "button",
                {
                  type: "submit",
                  disabled: processing,
                  className: "mt-2 w-full rounded-lg bg-[#1f1f1f] py-2 text-sm font-medium text-white transition hover:cursor-pointer hover:bg-[rgb(56,56,56)] disabled:cursor-not-allowed disabled:opacity-50",
                  children: processing ? "Submitting..." : "Submit"
                }
              )
            ]
          }
        )
      ] })
    ] })
  ] });
};
const __vite_glob_0_24 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Contact
}, Symbol.toStringTag, { value: "Module" }));
const HeroSection = () => {
  const [ctaHovered, setCtaHovered] = useState(false);
  const controls = useAnimation();
  useEffect(() => {
    controls.start({
      y: [0, -30, 0],
      transition: {
        repeat: Infinity,
        repeatType: "loop",
        duration: 5,
        ease: "easeInOut"
      }
    });
  }, [controls]);
  return /* @__PURE__ */ jsx(ScrollReveal, { className: "relative flex w-full flex-row flex-nowrap items-center justify-center overflow-visible p-0", children: /* @__PURE__ */ jsx("section", { className: "tablet:p-6 tablet:pb-20 desktop:pb-24 flex h-min w-full items-center justify-center bg-transparent p-4 pb-12", children: /* @__PURE__ */ jsxs("div", { className: "tablet:px-10 tablet:py-20 desktop:p-16 desktop:pt-[100px] desktop:grid-cols-2 tablet:grid-cols-12 relative grid w-full items-center rounded-xl [background-image:linear-gradient(116deg,_rgb(152,59,0)_0%,_rgb(92,36,0)_9%,_rgb(31,31,31)_31%)] px-4 py-14 shadow-lg", children: [
    /* @__PURE__ */ jsxs("div", { className: "tablet:col-span-8 desktop:col-span-1 z-10 flex w-full flex-col justify-center gap-4", children: [
      /* @__PURE__ */ jsxs("h1", { className: "tablet:text-[75px] tablet:w-full h-min w-fit text-left text-5xl leading-[90px] font-thin tracking-[-3.75px] text-white", children: [
        "We're Creative",
        " ",
        /* @__PURE__ */ jsx("br", { className: "tablet:hidden inline" }),
        " Digital Marketing Agency!"
      ] }),
      /* @__PURE__ */ jsx("p", { className: "tablet:text-lg w-full text-xs text-gray-300 [margin-block-end:0px]", children: "We're here to help you see through the eyes of your audience, paving the way for your success without limits." }),
      /* @__PURE__ */ jsxs(
        Link$1,
        {
          className: `tablet:mt-6 tablet:w-fit relative flex size-fit w-full cursor-pointer items-center overflow-hidden rounded-xl bg-[rgba(255,255,255,0.2)] px-0 py-1.5 text-white`,
          href: "/contact",
          onMouseEnter: () => setCtaHovered(true),
          onMouseLeave: () => setCtaHovered(false),
          children: [
            /* @__PURE__ */ jsxs(
              "div",
              {
                className: `tablet:w-[134.31px] relative flex h-10 w-full items-center justify-center overflow-hidden text-nowrap`,
                children: [
                  /* @__PURE__ */ jsx(
                    motion.span,
                    {
                      initial: { y: "0%" },
                      animate: ctaHovered ? { y: "-100%" } : { y: "0%" },
                      transition: {
                        duration: 0.45,
                        ease: "easeInOut"
                      },
                      className: `absolute inset-0 flex items-center justify-center rounded-[75%] text-sm font-medium text-white`,
                      children: "Schedule a Call"
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    motion.span,
                    {
                      initial: { y: "100%" },
                      animate: ctaHovered ? { y: "0%" } : { y: "100%" },
                      transition: {
                        duration: 0.45,
                        ease: "easeInOut"
                      },
                      className: `absolute inset-0 flex items-center justify-center rounded-[75%] text-sm font-medium text-white`,
                      children: "Schedule a Call"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsx("span", { className: "mr-1.5 ml-1 flex size-10 items-center justify-center rounded-lg bg-[#ff7a1a] p-1", children: /* @__PURE__ */ jsx(ArrowRightIcon, { size: 20 }) })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "tablet:mt-0 desktop:w-full tablet:col-span-4 desktop:col-span-1 relative mt-10 flex min-h-[370px] items-center justify-center", children: [
      /* @__PURE__ */ jsx(
        motion.img,
        {
          src: "/images/misc/panda-hero.png",
          alt: "Panda with headphones",
          className: "desktop:opacity-100 desktop:block desktop:h-[515px] desktop:w-[601px] absolute -right-16 -bottom-17 z-10 hidden cursor-grab rounded-br-3xl rounded-bl-3xl opacity-0",
          drag: true,
          dragElastic: 1,
          dragConstraints: {
            left: 0,
            right: 0,
            top: 0,
            bottom: 0
          }
        }
      ),
      /* @__PURE__ */ jsx(
        motion.img,
        {
          src: "/images/misc/baby-panda-hero.png",
          alt: "Baby Panda with headphones",
          className: "tablet:opacity-100 tablet:block desktop:hidden absolute right-1 bottom-23 z-10 hidden h-[336px] w-[258px] cursor-grab rounded-br-3xl rounded-bl-3xl opacity-0",
          drag: true,
          dragElastic: 1,
          dragConstraints: {
            left: 0,
            right: 0,
            top: 0,
            bottom: 0
          }
        }
      ),
      /* @__PURE__ */ jsx(
        motion.img,
        {
          src: "/images/misc/hero-left-shape.png",
          alt: "Left shape",
          className: "tablet:hidden desktop:block tablet:-bottom-40 tablet:left-[-60px] tablet:h-[209.625px] tablet:w-[217px] desktop:top-9/10 desktop:left-7 absolute top-[57%] z-10 w-[149px] cursor-grab",
          drag: true,
          dragElastic: 1,
          dragConstraints: {
            left: 0,
            right: 0,
            top: 0,
            bottom: 0
          },
          animate: controls,
          whileDrag: {
            y: 0
          },
          onDragEnd: () => {
            controls.start({
              y: [0, -30, 0],
              transition: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 5,
                ease: "easeInOut"
              }
            });
          }
        }
      ),
      /* @__PURE__ */ jsx(
        motion.img,
        {
          src: "/images/misc/hero-right-shape.png",
          alt: "Right shape",
          className: "desktop:-right-18 tablet:block desktop:bottom-8 tablet:right-[10px] tablet:bottom-[-90px] tablet:size-[180px] desktop:size-[130px] absolute right-[0px] bottom-[-10px] z-10 hidden size-44 cursor-grab brightness-200",
          drag: true,
          dragElastic: 1,
          dragConstraints: {
            left: 0,
            right: 0,
            top: 0,
            bottom: 0
          }
        }
      )
    ] })
  ] }) }) });
};
const WhatSetsUsApart = () => /* @__PURE__ */ jsx("section", { className: "bg-[#f6f7fa] py-16", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto w-full px-4 text-center", children: [
  /* @__PURE__ */ jsxs(ScrollReveal, { children: [
    /* @__PURE__ */ jsx("h2", { className: "tablet:text-4xl tablet:font-bold mb-4 text-2xl text-gray-900", children: "Explore What Sets Us Apart" }),
    /* @__PURE__ */ jsx("p", { className: "tablet:text-lg mx-auto mb-12 max-w-2xl text-base text-gray-700", children: "Explore how we stand out with innovative solutions designed to raise your fulfillment" })
  ] }),
  /* @__PURE__ */ jsxs("div", { className: "desktop:px-0 desktop:grid-cols-3 mx-auto grid w-full grid-cols-1 gap-4 px-8", children: [
    /* @__PURE__ */ jsxs(ScrollReveal, { className: "desktop:h-[260px] desktop:w-[373.328px] flex w-full flex-col items-start rounded-3xl bg-white p-8 text-left", children: [
      /* @__PURE__ */ jsx(
        RocketIcon,
        {
          weight: "duotone",
          color: "#8e8e8e",
          className: "mb-4",
          size: 48
        }
      ),
      /* @__PURE__ */ jsx("h3", { className: "mb-2 text-2xl font-normal text-gray-900", children: "Planning Phase" }),
      /* @__PURE__ */ jsx("p", { className: "text-base text-gray-700", children: "We map out the game plan upfront, deciding what needs to be done and when, so every step is clear and focused." })
    ] }),
    /* @__PURE__ */ jsxs(ScrollReveal, { className: "desktop:h-[260px] desktop:w-[373.328px] flex w-full flex-col items-start rounded-3xl bg-white p-8 text-left", children: [
      /* @__PURE__ */ jsx(
        UsersThreeIcon,
        {
          color: "#8e8e8e",
          weight: "duotone",
          className: "mb-4",
          size: 48
        }
      ),
      /* @__PURE__ */ jsx("h3", { className: "mb-2 text-2xl font-normal text-gray-900", children: "Strategy Blueprint" }),
      /* @__PURE__ */ jsx("p", { className: "text-base text-gray-700", children: "Once the plan is set, we craft a powerful strategy designed to drive your success and fuel your growth." })
    ] }),
    /* @__PURE__ */ jsxs(ScrollReveal, { className: "desktop:h-[260px] desktop:w-[373.328px] flex w-full flex-col items-start rounded-3xl bg-white p-8 text-left", children: [
      /* @__PURE__ */ jsx(
        GearIcon,
        {
          weight: "duotone",
          color: "#8e8e8e",
          className: "mb-4",
          size: 48
        }
      ),
      /* @__PURE__ */ jsx("h3", { className: "mb-2 text-2xl font-normal text-gray-900", children: "Working Process" }),
      /* @__PURE__ */ jsx("p", { className: "text-base text-gray-700", children: "With the plan and strategy in place, our team dive in wholeheartedly to propel your success." })
    ] })
  ] })
] }) });
const services = [
  {
    title: "Branding",
    desc: "Your company’s identity hinges on branding. We assist in shaping a distinct voice and identity.",
    img: "/images/services/branding-service.jpg",
    icons: [
      {
        src: "/images/serviceIcons/adobe-illustrator.png",
        alt: "Adobe Illustrator Logo"
      },
      {
        src: "/images/serviceIcons/adobe-photoshop.png",
        alt: "Adobe Photoshop Logo"
      }
    ]
  },
  {
    title: "Social Media Management",
    desc: "Your audience resides on social media, and we ensure your presence there! Our social media management services maintain your profiles.",
    icons: [
      {
        src: "/images/socialIcons/linkedin.png",
        alt: "LinkedIn Logo"
      },
      {
        src: "/images/socialIcons/facebook.png",
        alt: "Facebook Logo"
      },
      {
        src: "/images/socialIcons/instagram.png",
        alt: "Instagram Logo"
      }
    ]
  },
  {
    title: "Graphic Designing",
    desc: "Our visual design solutions generate powerful imagery, from logos to promotional resources, that deliver your message effectively.",
    img: "/images/services/graphic-designing.png"
  },
  {
    title: "Meta Advertisement",
    desc: "Target the right audience and maximize ROI with our Meta ad campaigns on FB and Instagram.",
    img: "/images/services/meta-advertisement.png"
  },
  {
    title: "Web Development",
    desc: "Your website is your digital storefront—we’re designed to captivate, engage, and drive traffic.",
    icons: [
      {
        src: "/images/techIcons/laravel.png",
        alt: "Laravel Logo"
      },
      {
        src: "/images/techIcons/bootstrap.png",
        alt: "Bootstrap Logo"
      },
      {
        src: "/images/techIcons/tailwind.png",
        alt: "Tailwind CSS Logo"
      },
      {
        src: "/images/techIcons/react.png",
        alt: "React Logo"
      },
      {
        src: "/images/techIcons/php.png",
        alt: "PHP Logo"
      }
    ]
  }
];
const OurServices = () => /* @__PURE__ */ jsx("section", { className: "tablet:py-16 flex items-center justify-center bg-[#f6f7fa]", children: /* @__PURE__ */ jsxs("div", { className: "desktop:w-[1232px] desktop:h-[872px] relative mx-auto w-full overflow-hidden", children: [
  /* @__PURE__ */ jsx(
    "img",
    {
      src: "/images/backgrounds/services-bg.jpg",
      alt: "BG",
      className: "absolute inset-0 z-0 h-full w-full object-cover object-[center_center]",
      style: { filter: "brightness(0.55)" }
    }
  ),
  /* @__PURE__ */ jsxs("div", { className: "tablet:px-12 relative z-10 px-6 py-10", children: [
    /* @__PURE__ */ jsxs("div", { className: "tablet:flex-row tablet:items-center tablet:justify-between mb-10 flex flex-col", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("span", { className: "mb-4 inline-block rounded-full bg-white/90 px-5 py-1 text-sm font-medium text-gray-900", children: "Our services" }),
        /* @__PURE__ */ jsx("h2", { className: "tablet:text-4xl mb-2 text-2xl leading-tight font-normal text-white", children: "Professional Services That Showcase Our Expertise." })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "tablet:pb-3 tablet:self-end tablet:mt-0 tablet:text-left tablet:text-lg mt-4 max-w-md text-base text-white/90", children: "From creative design to technical solutions, our services define industry excellence." })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "desktop:flex-row desktop:h-[584px] flex h-fit w-full flex-col flex-nowrap gap-4", children: [
      /* @__PURE__ */ jsxs(ScrollReveal, { className: "desktop:flex-[66.447%] desktop:h-[93.838%] flex w-full flex-col rounded-[9px] bg-white/90 p-6 shadow-md", children: [
        /* @__PURE__ */ jsx(
          "img",
          {
            src: services[0].img,
            alt: "Branding",
            className: "mb-4 h-[180px] w-full rounded-xl object-cover"
          }
        ),
        /* @__PURE__ */ jsx("h3", { className: "mb-1 text-lg font-semibold text-gray-900", children: services[0].title }),
        /* @__PURE__ */ jsx("p", { className: "mb-4 text-sm text-gray-700", children: services[0].desc }),
        /* @__PURE__ */ jsx("div", { className: "mt-auto flex items-center gap-2 pl-4", children: services[0].icons.map((icon, i) => /* @__PURE__ */ jsx(
          "img",
          {
            src: icon.src,
            alt: icon.alt,
            className: `-ml-5 w-[44px] rounded-full bg-white p-[2px] z-[1${i}]`
          },
          i
        )) })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "desktop:h-[548px] desktop:w-fit flex w-full flex-col justify-between gap-4", children: [
        /* @__PURE__ */ jsxs(ScrollReveal, { className: "desktop:w-[353.84px] flex min-h-[210px] w-full flex-col rounded-[9px] bg-white/90 p-6 shadow-md", children: [
          /* @__PURE__ */ jsx("h3", { className: "mb-1 text-lg font-semibold text-gray-900", children: services[1].title }),
          /* @__PURE__ */ jsx("p", { className: "mb-4 text-sm text-gray-700", children: services[1].desc }),
          /* @__PURE__ */ jsx("div", { className: "mt-auto flex items-center gap-2 pl-4", children: services[1].icons.map((icon, i) => /* @__PURE__ */ jsx(
            "img",
            {
              src: icon.src,
              alt: icon.alt,
              className: `-ml-5 w-[44px] rounded-full bg-white p-[2px] z-[1${i}]`
            },
            i
          )) })
        ] }),
        /* @__PURE__ */ jsxs(ScrollReveal, { className: "desktop:h-[322px] desktop:w-[353.84px] flex w-full flex-col rounded-[9px] bg-white/90 p-5 shadow-md", children: [
          /* @__PURE__ */ jsx(
            "img",
            {
              src: services[3].img,
              alt: "Meta Advertisement",
              className: "tablet:hidden desktop:block mb-4 h-28 w-full rounded-xl object-cover"
            }
          ),
          /* @__PURE__ */ jsx("h3", { className: "mb-1 text-lg font-semibold text-gray-900", children: services[3].title }),
          /* @__PURE__ */ jsx("p", { className: "mb-4 text-sm text-gray-700", children: services[3].desc })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "desktop:h-[548px] flex w-full flex-col justify-between gap-4", children: [
        /* @__PURE__ */ jsxs(ScrollReveal, { className: "desktop:h-[342px] flex w-full flex-col rounded-[9px] bg-white/90 p-5 shadow-md", children: [
          /* @__PURE__ */ jsx(
            "img",
            {
              src: services[2].img,
              alt: "Graphic Designing",
              className: "mb-4 h-28 w-full rounded-xl object-cover"
            }
          ),
          /* @__PURE__ */ jsx("h3", { className: "mb-1 text-lg font-semibold text-gray-900", children: services[2].title }),
          /* @__PURE__ */ jsx("p", { className: "mb-4 text-sm text-gray-700", children: services[2].desc })
        ] }),
        /* @__PURE__ */ jsxs(ScrollReveal, { className: "desktop:h-[190px] flex w-full flex-col rounded-[9px] bg-white/90 p-5 shadow-md", children: [
          /* @__PURE__ */ jsx("h3", { className: "mb-1 text-lg font-semibold text-gray-900", children: services[4].title }),
          /* @__PURE__ */ jsx("p", { className: "mb-4 text-sm text-gray-700", children: services[4].desc }),
          /* @__PURE__ */ jsx("div", { className: "mt-auto flex items-center gap-2 pl-4", children: services[4].icons.map((icon, i) => /* @__PURE__ */ jsx(
            "img",
            {
              src: icon.src,
              alt: icon.alt,
              className: `-ml-5 w-[44px] rounded-full bg-white p-[2px] z-[1${i}]`
            },
            i
          )) })
        ] })
      ] })
    ] })
  ] })
] }) });
function MotionHeading({ children, className }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-20% 0px" });
  const [done, setDone] = useState({});
  let charIdx = 0;
  function splitWordsAndSpaces(children2) {
    const result = [];
    React.Children.forEach(children2, (child) => {
      if (typeof child === "string") {
        const regex = /(\S+)|(\s+)/g;
        let match;
        while ((match = regex.exec(child)) !== null) {
          if (match[1]) {
            result.push({ type: "word", value: match[1] });
          } else if (match[2]) {
            result.push({ type: "space", value: match[2] });
          }
        }
      } else if (React.isValidElement(child) && child.type === "br") {
        result.push({ type: "br" });
      } else if (React.isValidElement(child)) {
        result.push(...splitWordsAndSpaces(child.props.children));
      }
    });
    return result;
  }
  const items = splitWordsAndSpaces(children);
  return /* @__PURE__ */ jsx("div", { ref, className, children: /* @__PURE__ */ jsx(AnimatePresence, { children: isInView && /* @__PURE__ */ jsx("span", { className: "inline-block w-full", children: items.map((item, idx) => {
    if (item.type === "br") {
      return /* @__PURE__ */ jsx("br", {}, `br-${idx}`);
    }
    if (item.type === "space") {
      return item.value.split("").map((sp, i) => /* @__PURE__ */ jsx("span", { children: sp === " " ? " " : sp }, `space-${idx}-${i}`));
    }
    if (item.type === "word") {
      const word = item.value;
      return /* @__PURE__ */ jsx("span", { className: "inline-block", children: word.split("").map((char, cidx) => {
        const delay = charIdx * 0.04;
        const thisIdx = charIdx;
        charIdx++;
        return /* @__PURE__ */ jsx(
          motion.span,
          {
            initial: {
              opacity: 0,
              filter: "blur(10px)",
              y: 50,
              scale: 0.8,
              display: "inline-block"
            },
            animate: {
              opacity: 1,
              filter: "blur(0px)",
              y: 0,
              scale: 1
            },
            exit: {
              opacity: 0,
              filter: "blur(10px)",
              y: -20,
              scale: 0.8,
              display: "inline-block"
            },
            transition: {
              duration: 0.8,
              delay,
              ease: [0.6, 0.6, 0, 1]
            },
            className: "animated-char",
            onAnimationComplete: () => setDone((prev) => ({ ...prev, [thisIdx]: true })),
            children: char === " " ? " " : char
          },
          cidx
        );
      }) }, `word-${idx}`);
    }
    return null;
  }) }) }) });
}
const ImpactStatement = () => /* @__PURE__ */ jsxs("section", { className: "xs:py-16 tablet:py-20 relative flex w-full items-center justify-center overflow-visible bg-[#f6f7fa] py-12", children: [
  /* @__PURE__ */ jsxs(ScrollReveal, { children: [
    /* @__PURE__ */ jsx(
      "img",
      {
        src: "/images/misc/star-object.png",
        alt: "Star Object",
        className: "tablet:top-1/2 tablet:left-10 tablet:-translate-y-1/2 tablet:size-16 absolute top-1/5 left-0 size-14"
      }
    ),
    /* @__PURE__ */ jsx(
      "img",
      {
        src: "/images/misc/spring-object.png",
        alt: "Spring Object",
        className: "tablet:block tablet:h-24 tablet:w-24 absolute top-0 right-16 hidden size-24",
        style: { minWidth: 96, minHeight: 96 }
      }
    )
  ] }),
  /* @__PURE__ */ jsx("div", { className: "flex w-full flex-1 items-center justify-center", children: /* @__PURE__ */ jsx(MotionHeading, { className: "xs:mx-6 xs:leading-relaxed tablet:mx-0 text-4xl tablet:leading-snug mx-4 max-w-4xl text-center leading-relaxed font-normal text-gray-900", children: "We have been creating projects that remain relevant today, tomorrow, and for decades to come" }) })
] });
const plans = [
  {
    name: "Part-time",
    price: "$2450",
    features: [
      "Fast delivery & response",
      "Pause / cancel anytime",
      "Dedicated project manager",
      "1 request at the time",
      "SEO Marketing"
    ],
    button: {
      text: "Get Started",
      style: "border border-[#1f1f1f] text-[#1f1f1f] bg-white hover:bg-gray-50"
    },
    highlight: false
  },
  {
    name: "Full-time",
    price: "$3950",
    features: [
      "Fast delivery & response",
      "Pause / cancel anytime",
      "Dedicated project manager",
      "10 request at the time",
      "E-commerce integration"
    ],
    button: {
      text: "Get Started",
      style: "bg-[#1f1f1f] text-white hover:bg-gray-900"
    },
    highlight: false
  },
  {
    name: "Custom",
    price: "$5999",
    features: [
      "Fast delivery & response",
      "Pause / cancel anytime",
      "Dedicated project manager",
      "Unlimited request",
      "E-commerce integration"
    ],
    button: {
      text: "Get Started",
      style: "bg-orange-500 text-white hover:bg-orange-600"
    },
    highlight: true
  }
];
const PricingSection = () => /* @__PURE__ */ jsxs("section", { className: "flex w-full flex-col items-center bg-[#f7f7f9] py-20", children: [
  /* @__PURE__ */ jsxs(ScrollReveal, { className: "mb-12 text-center", children: [
    /* @__PURE__ */ jsx("span", { className: "mb-3 inline-block rounded-full bg-white px-4 py-1 text-sm font-medium tracking-wide text-gray-900", children: "Simple Pricing" }),
    /* @__PURE__ */ jsx("h2", { className: "tablet:font-bold tablet:text-5xl mb-2 text-4xl", children: "Unlock Your Growth" })
  ] }),
  /* @__PURE__ */ jsx("div", { className: "desktop:max-w-5xl desktop:px-0 desktop:flex-row flex w-full flex-col justify-center gap-7 px-8", children: plans.map((plan, idx) => /* @__PURE__ */ jsxs(
    ScrollReveal,
    {
      className: `desktop:max-w-[370px] xs:min-w-[290px] desktop:mx-0 flex w-full flex-1 flex-col rounded-2xl bg-white px-8 py-8 shadow-md ${plan.highlight ? "relative overflow-hidden bg-gradient-to-tl from-[#1f1f1f] to-orange-900 text-white" : "bg-white text-[#1f1f1f]"}`,
      children: [
        /* @__PURE__ */ jsxs("div", { className: "mb-2 flex items-center justify-between", children: [
          /* @__PURE__ */ jsx(
            "span",
            {
              className: `text-2xl ${plan.highlight ? "text-white" : "text-[#1f1f1f]"}`,
              children: plan.name
            }
          ),
          plan.highlight && /* @__PURE__ */ jsx("span", { className: "rounded-full border-[1px] border-orange-500 bg-transparent pt-0.5 pr-3.5 pb-1.5 pl-3 text-xs font-semibold text-orange-500 shadow", children: "Popular" })
        ] }),
        /* @__PURE__ */ jsx(
          "hr",
          {
            className: `my-2 ${plan.highlight ? "border-white/20" : "border-gray-200"}`
          }
        ),
        /* @__PURE__ */ jsx("ul", { className: "mt-2 mb-7 space-y-2", children: plan.features.map((feature, i) => /* @__PURE__ */ jsxs(
          "li",
          {
            className: `flex items-start gap-2 text-sm ${plan.highlight ? "text-orange-100" : "text-gray-700"}`,
            children: [
              /* @__PURE__ */ jsx("span", { className: "mt-1", children: "•" }),
              /* @__PURE__ */ jsx("span", { children: feature })
            ]
          },
          i
        )) }),
        /* @__PURE__ */ jsxs("div", { className: "mt-auto", children: [
          /* @__PURE__ */ jsx(
            "span",
            {
              className: `block text-4xl ${plan.highlight ? "text-white" : "text-[#1f1f1f]"}`,
              children: plan.price
            }
          ),
          /* @__PURE__ */ jsx(
            "span",
            {
              className: `ml-1 text-base ${plan.highlight ? "text-gray-300" : "text-gray-400"}`,
              children: "/month"
            }
          )
        ] }),
        /* @__PURE__ */ jsx(
          "button",
          {
            className: `mt-6 w-full cursor-pointer rounded-lg py-2.5 text-sm font-semibold transition ${plan.button.style} ${plan.highlight ? "shadow-lg" : ""}`,
            children: plan.button.text
          }
        )
      ]
    },
    plan.name
  )) })
] });
const testimonials = [
  {
    name: "Owner",
    company: "Elite Fitness Co.",
    text: "Working with Panda Patronage transformed our brand’s online presence. Their innovative strategies increased our website traffic by 45% in just 3 months!",
    img: "/images/testimonials/elite-fitness-owner.png",
    bg: "#FDF6F3",
    badge: "#fff"
  },
  {
    name: "Manager",
    company: "GreenTech Solutions",
    text: "Panda Patronage took our ad campaigns to the next level. Their full-funnel approach helped us achieve a 200% ROI on our marketing spend.",
    img: "/images/testimonials/greentech-manager.png",
    bg: "#FFF3ED",
    badge: "#F8E6D9"
  },
  {
    name: "CEO",
    company: "Harmony Skin Care",
    text: "We struggled with brand consistency across platforms until their team created a cohesive strategy that boosted customer engagement.",
    img: "/images/testimonials/harmony-ceo.png",
    bg: "#FFF7EB",
    badge: "#F8EED9"
  }
];
const logos = [
  "/images/logos/logo-1.svg",
  "/images/logos/logo-2.svg",
  "/images/logos/logo-3.svg",
  "/images/logos/logo-4.svg",
  "/images/logos/logo-5.svg",
  "/images/logos/logo-6.svg",
  "/images/logos/logo-7.svg",
  "/images/logos/logo-8.svg",
  "/images/logos/logo-9.svg",
  "/images/logos/logo-1.svg",
  "/images/logos/logo-2.svg"
  // Using logo-2 as placeholder for the missing one
];
const TestimonialsSection = () => {
  return /* @__PURE__ */ jsxs("section", { className: "flex flex-col items-center bg-white py-16", children: [
    /* @__PURE__ */ jsxs(ScrollReveal, { className: "mb-10 text-center", children: [
      /* @__PURE__ */ jsx("span", { className: "mb-3 inline-block rounded-full bg-gray-100 px-4 py-1 text-xs font-medium tracking-wide text-gray-700", children: "Testimonials" }),
      /* @__PURE__ */ jsx("h2", { className: "tablet:text-4xl mb-2 text-2xl tablet:font-bold", children: "Our satisfied customers" }),
      /* @__PURE__ */ jsx("p", { className: "mx-auto max-w-xl text-base tablet:text-lg text-gray-500", children: "Panda Patronage empowers teams with seamless Strategies and time-saving Solutions. Discover client success!" })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "desktop:flex-row tablet:flex-nowrap desktop:px-0 tablet:px-8 mb-12 flex w-full flex-col flex-wrap justify-center gap-7 px-4", children: testimonials.map((t, i) => /* @__PURE__ */ jsxs(
      ScrollReveal,
      {
        className: "desktop:mx-0 desktop:max-w-[340px] tablet:min-w-[280px] mx-auto flex w-full flex-1 flex-col items-start gap-4 rounded-2xl px-6 py-7 shadow-md",
        style: { background: t.bg },
        children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3.5", children: [
            /* @__PURE__ */ jsx("div", { className: "flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-md ring-2 ring-white", children: /* @__PURE__ */ jsx(
              "img",
              {
                src: t.img,
                alt: t.name,
                width: 42,
                height: 42,
                className: "h-[42px] w-[42px] rounded-full object-cover"
              }
            ) }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("div", { className: "text-base font-semibold text-gray-900", children: t.name }),
              /* @__PURE__ */ jsxs("div", { className: "mt-0.5 text-sm text-gray-400", children: [
                "– ",
                t.company
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "mt-1 text-[1.08rem] leading-relaxed text-gray-800", children: [
            "“",
            t.text,
            "”"
          ] })
        ]
      },
      i
    )) }),
    /* @__PURE__ */ jsxs("div", { className: "relative mx-auto mt-4 h-14 w-full max-w-6xl overflow-hidden", children: [
      /* @__PURE__ */ jsx("div", { className: "animate-logo-slider flex items-center gap-11 will-change-transform", children: [...logos, ...logos].map((logo, i) => /* @__PURE__ */ jsx(
        "img",
        {
          src: logo,
          alt: "logo",
          className: "h-8 opacity-70 grayscale select-none"
        },
        i
      )) }),
      /* @__PURE__ */ jsx(
        "div",
        {
          className: "pointer-events-none absolute top-0 left-0 z-10 h-full w-20",
          style: {
            background: "linear-gradient(90deg, #fff 70%, transparent 100%)"
          }
        }
      ),
      /* @__PURE__ */ jsx(
        "div",
        {
          className: "pointer-events-none absolute top-0 right-0 z-10 h-full w-20",
          style: {
            background: "linear-gradient(270deg, #fff 70%, transparent 100%)"
          }
        }
      )
    ] })
  ] });
};
const ProjectShowcase = ({ cases = [] }) => /* @__PURE__ */ jsxs("section", { className: "tablet:px-0 bg-white px-2 py-24", children: [
  /* @__PURE__ */ jsxs(ScrollReveal, { className: "mx-auto mb-14 max-w-6xl text-center", children: [
    /* @__PURE__ */ jsx("h2", { className: "tablet:text-5xl tablet:font-bold mb-4 text-2xl text-gray-900", children: "Building Digital Excellence with Panda." }),
    /* @__PURE__ */ jsx("p", { className: "tablet:text-lg mx-auto max-w-2xl text-base text-gray-500", children: "Discover the innovative marketing strategies that set Neutra apart, driving success in the digital landscape." })
  ] }),
  /* @__PURE__ */ jsx("div", { className: "desktop:px-0 tablet:grid-cols-2 mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 px-4", children: cases.map((project, idx) => /* @__PURE__ */ jsx(
    Link$1,
    {
      href: project.url,
      className: "group mb-2 flex flex-col items-center rounded-2xl bg-[#f6f7fa] p-6 shadow-sm transition-all duration-300 hover:scale-[1.025] hover:cursor-pointer focus:ring-2 focus:ring-[#ff6400] focus:ring-offset-2 focus:outline-none",
      tabIndex: 0,
      children: /* @__PURE__ */ jsxs(ScrollReveal, { children: [
        /* @__PURE__ */ jsx(
          "div",
          {
            className: "mb-6 flex w-full items-center justify-center overflow-hidden rounded-2xl",
            style: {
              background: idx % 2 === 0 ? "#23402C" : "linear-gradient(90deg, #6B4EFF 0%, #A259FF 100%)"
            },
            children: /* @__PURE__ */ jsx(
              "img",
              {
                src: project.img,
                alt: project.title,
                className: "pointer-events-none size-full rounded-[inherit] object-cover object-center transition-transform duration-600 group-hover:scale-110"
              }
            )
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "w-full text-left", children: [
          /* @__PURE__ */ jsxs("div", { className: "mb-3 flex items-center justify-between", children: [
            /* @__PURE__ */ jsx("h3", { className: "pointer-events-none text-xl font-semibold text-gray-900", children: project.title }),
            /* @__PURE__ */ jsx(
              ArrowUpRightIcon,
              {
                className: "tablet:opacity-0 tablet:-translate-x-2 tablet:translate-y-2 tablet:group-hover:opacity-100 tablet:group-hover:translate-x-0 tablet:group-hover:translate-y-0 tablet:transition-all tablet:duration-300 pointer-events-none opacity-100",
                size: 32
              }
            )
          ] }),
          /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-2", children: project.tag && /* @__PURE__ */ jsx("span", { className: "pointer-events-none rounded-full border border-gray-300 bg-white px-4 py-1 text-sm font-medium text-gray-700", children: project.tag }) })
        ] })
      ] })
    },
    project.title
  )) })
] });
const Home = ({ seoData, cases = [] }) => {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      SeoHead,
      {
        title: seoData?.meta?.title,
        description: seoData?.meta?.description,
        keywords: seoData?.meta?.keywords,
        canonical: seoData?.meta?.canonical,
        ogTitle: seoData?.meta?.["og:title"],
        ogDescription: seoData?.meta?.["og:description"],
        ogImage: seoData?.meta?.["og:image"],
        ogUrl: seoData?.meta?.["og:url"],
        ogType: seoData?.meta?.["og:type"],
        twitterTitle: seoData?.meta?.["twitter:title"],
        twitterDescription: seoData?.meta?.["twitter:description"],
        twitterImage: seoData?.meta?.["twitter:image"],
        structuredData: seoData?.structuredData
      }
    ),
    /* @__PURE__ */ jsx(HeroSection, {}),
    /* @__PURE__ */ jsx(WhatSetsUsApart, {}),
    /* @__PURE__ */ jsx(OurServices, {}),
    /* @__PURE__ */ jsx(ImpactStatement, {}),
    /* @__PURE__ */ jsx(ProjectShowcase, { cases }),
    /* @__PURE__ */ jsx(TestimonialsSection, {}),
    /* @__PURE__ */ jsx(PricingSection, {}),
    /* @__PURE__ */ jsx(FaqsSection, {})
  ] });
};
const __vite_glob_0_25 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Home
}, Symbol.toStringTag, { value: "Module" }));
const Licensing = () => {
  return /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-2xl px-4 py-12 text-gray-900", children: [
    /* @__PURE__ */ jsx("h1", { className: "tablet:text-4xl tablet:font-bold mb-2 text-2xl font-normal", children: "Licensing" }),
    /* @__PURE__ */ jsx("p", { className: "mb-10 text-gray-500", children: "September 27, 2023" }),
    /* @__PURE__ */ jsx("h2", { className: "mb-6 text-2xl font-normal", children: "Software Licensing Agreement" }),
    /* @__PURE__ */ jsx("p", { className: "mb-8 text-base", children: 'This Software Licensing Agreement ("Agreement") is entered into between [Your Company Name], hereinafter referred to as the "Licensor," and the individual or entity that accepts the terms of this Agreement, hereinafter referred to as the "Licensee."' }),
    /* @__PURE__ */ jsx("h3", { className: "mb-2 text-lg font-normal", children: "License Grant" }),
    /* @__PURE__ */ jsx("p", { className: "mb-8 text-base", children: 'Subject to the terms and conditions of this Agreement, Licensor grants Licensee a non-exclusive, non-transferable, and revocable license to use the software ("Software") provided by Licensor. This license allows Licensee to install and use the Software on a single computer or device.' }),
    /* @__PURE__ */ jsx("h3", { className: "mb-2 text-lg font-normal", children: "License Restrictions" }),
    /* @__PURE__ */ jsxs("ol", { className: "mb-8 list-inside list-decimal space-y-1 text-base", children: [
      /* @__PURE__ */ jsx("li", { children: "Licensee may not sublicense, sell, assign, or otherwise transfer the Software to any third party." }),
      /* @__PURE__ */ jsx("li", { children: "Licensee may not modify, reverse engineer, decompile, or disassemble the Software." }),
      /* @__PURE__ */ jsx("li", { children: "Licensee may not distribute, share, or make the Software available over a network, either in part or in its entirety." })
    ] }),
    /* @__PURE__ */ jsx("h3", { className: "mb-2 text-lg font-normal", children: "Intellectual Property" }),
    /* @__PURE__ */ jsx("p", { className: "mb-8 text-base", children: "The Software is the intellectual property of Licensor and is protected by copyright and other intellectual property laws. Licensee acknowledges that this Agreement does not grant Licensee any ownership or rights to the Software." }),
    /* @__PURE__ */ jsx("h3", { className: "mb-2 text-lg font-normal", children: "Termination" }),
    /* @__PURE__ */ jsx("p", { className: "mb-8 text-base", children: "Licensor reserves the right to terminate this Agreement at any time if Licensee fails to comply with its terms. Upon termination, Licensee must cease using the Software and destroy all copies." }),
    /* @__PURE__ */ jsx("h3", { className: "mb-2 text-lg font-normal", children: "Warranty Disclaimer" }),
    /* @__PURE__ */ jsx("p", { className: "mb-8 text-base", children: 'The Software is provided "as is" and without warranties. Licensor disclaims any and all warranties, including but not limited to, the implied warranties of merchantability and fitness for a particular purpose.' }),
    /* @__PURE__ */ jsx("h3", { className: "mb-2 text-lg font-normal", children: "Limitation of Liability" }),
    /* @__PURE__ */ jsx("p", { className: "mb-8 text-base", children: "Licensor shall not be liable for any damages, including but not limited to, direct, indirect, special, or consequential damages arising out of the use or inability to use the Software." }),
    /* @__PURE__ */ jsx("h3", { className: "mb-2 text-lg font-normal", children: "Entire Agreement" }),
    /* @__PURE__ */ jsx("p", { className: "mb-8 text-base", children: "This Agreement constitutes the entire understanding between the parties and supersedes all previous agreements, understandings, and representations." }),
    /* @__PURE__ */ jsx("p", { className: "mt-10 text-base", children: "By accepting the terms of this Agreement, Licensee acknowledges that they have read, understood, and agree to be bound by its terms." })
  ] });
};
const __vite_glob_0_26 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Licensing
}, Symbol.toStringTag, { value: "Module" }));
const NotFound = () => {
  return /* @__PURE__ */ jsxs("div", { className: "flex min-h-screen flex-col items-center justify-center bg-gray-100 px-4", children: [
    /* @__PURE__ */ jsx("span", { className: "mb-4 rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-[#1f1f1f]", children: "404 error" }),
    /* @__PURE__ */ jsx("h1", { className: "tablet:text-4xl tablet:font-bold mb-2 text-center text-2xl text-gray-900", children: "Page not found" }),
    /* @__PURE__ */ jsx("p", { className: "tablet:text-lg mb-8 max-w-md text-center text-base text-gray-500", children: "We're sorry, but the page you're looking for could not be found. It may have been moved, deleted, or never existed in the first place." }),
    /* @__PURE__ */ jsxs("div", { className: "tablet:flex-row tablet:w-auto flex w-full flex-col gap-3", children: [
      /* @__PURE__ */ jsxs(
        Link$1,
        {
          href: "/",
          className: "tablet:inline-flex flex w-full items-center justify-center gap-2 rounded-md bg-gray-900 px-4 py-2 text-sm font-semibold text-white shadow transition hover:bg-gray-800",
          children: [
            /* @__PURE__ */ jsx(HouseIcon, { size: 20, weight: "fill" }),
            "Go back home"
          ]
        }
      ),
      /* @__PURE__ */ jsx(
        Link$1,
        {
          href: "/contact",
          className: "tablet:inline-flex flex items-center justify-center gap-2 rounded-md bg-gray-100 px-5 py-[14px] text-sm font-semibold text-gray-900 transition hover:bg-gray-200",
          children: "Contact"
        }
      )
    ] })
  ] });
};
const __vite_glob_0_27 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: NotFound
}, Symbol.toStringTag, { value: "Module" }));
const PrivacyPolicy = () => {
  return /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-2xl px-4 py-16 text-gray-800", children: [
    /* @__PURE__ */ jsx("h1", { className: "mb-2 text-4xl font-bold", children: "Privacy Policy" }),
    /* @__PURE__ */ jsx("p", { className: "mb-8 text-sm text-gray-500", children: "September 27, 2023" }),
    /* @__PURE__ */ jsxs("section", { className: "mb-8", children: [
      /* @__PURE__ */ jsx("h2", { className: "mb-2 text-xl font-semibold", children: "Introduction" }),
      /* @__PURE__ */ jsx("p", { children: 'Welcome to Codify ("we", "our", or "us"). At Neutra, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, and protect your personal data when you use our website, products, or services. By accessing or using our services, you consent to the practices described in this Privacy Policy.' })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "mb-8", children: [
      /* @__PURE__ */ jsx("h2", { className: "mb-2 text-xl font-semibold", children: "Information We Collect" }),
      /* @__PURE__ */ jsx("p", { className: "mb-2", children: "We may collect various types of information, including:" }),
      /* @__PURE__ */ jsxs("ul", { className: "list-disc space-y-1 pl-6", children: [
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("span", { className: "font-medium", children: "Personal Information:" }),
          " Such as your name, email address, and other identifying information you provide when registering or contacting us."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("span", { className: "font-medium", children: "Usage Data:" }),
          " Information about how you interact with our website, products, and services, including IP addresses, device and browser information, and access times."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("span", { className: "font-medium", children: "Cookies:" }),
          " We use cookies to collect information about your preferences, settings, and browsing patterns. You can manage cookie preferences in your browser settings."
        ] }),
        /* @__PURE__ */ jsxs("li", { children: [
          /* @__PURE__ */ jsx("span", { className: "font-medium", children: "Third-party Information:" }),
          " ",
          "Information we may receive from third-party sources or services, which may include social media platforms."
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "mb-8", children: [
      /* @__PURE__ */ jsx("h2", { className: "mb-2 text-xl font-semibold", children: "How We Use Your Information" }),
      /* @__PURE__ */ jsx("p", { className: "mb-2", children: "We use your information for various purposes, including:" }),
      /* @__PURE__ */ jsxs("ul", { className: "list-disc space-y-1 pl-6", children: [
        /* @__PURE__ */ jsx("li", { children: "Providing and improving our products and services." }),
        /* @__PURE__ */ jsx("li", { children: "Responding to your inquiries and support requests." }),
        /* @__PURE__ */ jsx("li", { children: "Sending you promotional materials and updates (if you opt-in)." }),
        /* @__PURE__ */ jsx("li", { children: "Complying with legal obligations and protecting our rights." })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "mb-8", children: [
      /* @__PURE__ */ jsx("h2", { className: "mb-2 text-xl font-semibold", children: "Data Security" }),
      /* @__PURE__ */ jsx("p", { children: "We take the security of your personal information seriously and employ appropriate technical and organizational measures to safeguard it. However, no method of online transmission or storage is 100% secure, and we cannot guarantee absolute security." })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "mb-8", children: [
      /* @__PURE__ */ jsx("h2", { className: "mb-2 text-xl font-semibold", children: "Third-party Links" }),
      /* @__PURE__ */ jsx("p", { children: "Our website may contain links to third-party sites or services not operated by us. We are not responsible for the privacy practices of such third parties. We encourage you to review their privacy policies." })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "mb-8", children: [
      /* @__PURE__ */ jsx("h2", { className: "mb-2 text-xl font-semibold", children: "Your Choices" }),
      /* @__PURE__ */ jsx("p", { children: "You can update or delete your personal information by contacting us. You can also opt-out of receiving promotional communications from us." })
    ] }),
    /* @__PURE__ */ jsxs("section", { children: [
      /* @__PURE__ */ jsx("h2", { className: "mb-2 text-xl font-semibold", children: "Changes to This Policy" }),
      /* @__PURE__ */ jsx("p", { children: "We may update this Privacy Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. We will post the updated Privacy Policy on our website." })
    ] })
  ] });
};
const __vite_glob_0_28 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: PrivacyPolicy
}, Symbol.toStringTag, { value: "Module" }));
const TermsOfUse = () => {
  return /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-2xl px-4 py-12 text-gray-900", children: [
    /* @__PURE__ */ jsx("h1", { className: "mb-2 text-4xl font-bold", children: "Terms of Use" }),
    /* @__PURE__ */ jsx("p", { className: "mb-10 text-gray-500", children: "September 27, 2023" }),
    /* @__PURE__ */ jsx("p", { className: "mb-4 text-base", children: 'Please read these Terms of Use ("Agreement") carefully before using Neutra ("us," "we," or "our"). This Agreement sets forth the legally binding terms and conditions for your use of the Neutra website and any of its related services.' }),
    /* @__PURE__ */ jsx("p", { className: "mb-8 text-base", children: "By accessing or using Neutra in any manner, including, but not limited to, visiting or browsing Neutra or contributing content or other materials to Neutra, you agree to be bound by this Agreement." }),
    /* @__PURE__ */ jsx("h3", { className: "mt-8 mb-2 text-lg font-semibold", children: "Intellectual Property" }),
    /* @__PURE__ */ jsx("p", { className: "mb-8 text-base", children: "Neutra and its original content, features, and functionality are owned by Neutra and are protected by international copyright, trademark, patent, trade secret, and other intellectual property or proprietary rights laws." }),
    /* @__PURE__ */ jsx("h3", { className: "mt-8 mb-2 text-lg font-semibold", children: "Termination" }),
    /* @__PURE__ */ jsx("p", { className: "mb-8 text-base", children: "We may terminate your access to Neutra, without cause or notice, which may result in the forfeiture and destruction of all information associated with your account. All provisions of this Agreement that by their nature should survive termination shall survive termination, including, without limitation, ownership provisions, warranty disclaimers, indemnity, and limitations of liability." }),
    /* @__PURE__ */ jsx("h3", { className: "mt-8 mb-2 text-lg font-semibold", children: "Links to Other Websites" }),
    /* @__PURE__ */ jsx("p", { className: "mb-8 text-base", children: "Our website may contain links to third-party websites. These links are provided solely as a convenience to you. By linking to these websites, we do not create or have an affiliation with, or sponsor such third-party websites. The inclusion of links within our website does not constitute any endorsement, guarantee, warranty, or recommendation of such third-party websites. Codify has no control over the legal documents and privacy practices of third-party websites. As such, you access any such third-party websites at your own risk." }),
    /* @__PURE__ */ jsx("h3", { className: "mt-8 mb-2 text-lg font-semibold", children: "Changes to This Agreement" }),
    /* @__PURE__ */ jsx("p", { className: "mb-8 text-base", children: "We reserve the right to modify this Agreement at any time. You should check this Agreement periodically for changes. By using Neutra after we post any changes to this Agreement, you agree to accept those changes, whether or not you have reviewed them." }),
    /* @__PURE__ */ jsx("h3", { className: "mt-8 mb-2 text-lg font-semibold", children: "Contact Us" }),
    /* @__PURE__ */ jsx("p", { className: "mb-8 text-base", children: "If you have any questions about this Agreement, please contact us at hello@neutra.com." })
  ] });
};
const __vite_glob_0_29 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: TermsOfUse
}, Symbol.toStringTag, { value: "Module" }));
function ContactModal({ open, onClose }) {
  const { data, setData, post, processing, reset } = useForm({
    name: "",
    company_name: "",
    phone_number: "",
    email: "",
    message: ""
  });
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);
  if (!open) return null;
  const handleSubmit = (e) => {
    e.preventDefault();
    post("/contact", {
      onSuccess: () => {
        reset();
        onClose();
        toast.success(
          "Message sent successfully!\nWe will respond shortly!"
        );
      }
    });
  };
  return /* @__PURE__ */ jsxs("div", { className: "fixed inset-0 z-[100] flex items-center justify-center", children: [
    /* @__PURE__ */ jsx(
      "div",
      {
        className: "fixed inset-0 bg-black/40 backdrop-blur-[6px] transition-opacity",
        "aria-hidden": "true",
        onClick: onClose
      }
    ),
    /* @__PURE__ */ jsxs(
      "div",
      {
        className: "relative z-10 mx-auto flex h-fit w-full max-w-lg flex-col gap-8 rounded-3xl border-10 border-[#F5F6F9] bg-white p-8 shadow-2xl md:p-10",
        onClick: (e) => e.stopPropagation(),
        role: "dialog",
        "aria-modal": "true",
        children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              onClick: onClose,
              className: "absolute top-1 right-1 flex size-8 cursor-pointer items-center justify-center rounded-full bg-gray-500 hover:bg-gray-400 focus:ring-2 focus:ring-black/20 focus:outline-none",
              "aria-label": "Close",
              children: /* @__PURE__ */ jsx(XIcon, { size: 24, weight: "bold", className: "text-white" })
            }
          ),
          /* @__PURE__ */ jsxs(
            "form",
            {
              className: "flex flex-col gap-2",
              onSubmit: handleSubmit,
              autoComplete: "off",
              children: [
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsx("label", { className: "mb-2 block text-sm font-normal text-black", children: "Name" }),
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      type: "text",
                      value: data.name || "",
                      onChange: (e) => setData("name", e.target.value),
                      className: "w-full rounded-xl border-none bg-gray-100 px-4 py-2 text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-[rgb(255,108,10)] focus:outline-none",
                      placeholder: "Panda Patronage",
                      name: "name",
                      autoComplete: "name",
                      autoFocus: true,
                      required: true
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "flex gap-4", children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
                    /* @__PURE__ */ jsx("label", { className: "mb-2 block text-sm font-normal text-black", children: "Company Name" }),
                    /* @__PURE__ */ jsx(
                      "input",
                      {
                        type: "text",
                        value: data.company_name || "",
                        onChange: (e) => setData("company_name", e.target.value),
                        className: "w-full rounded-xl border-none bg-gray-100 px-4 py-2 text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-[rgb(255,108,10)] focus:outline-none",
                        placeholder: "Panda Patronage",
                        name: "company_name",
                        autoComplete: "organization",
                        required: true
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
                    /* @__PURE__ */ jsx("label", { className: "mb-2 block text-sm font-normal text-black", children: "Phone Number" }),
                    /* @__PURE__ */ jsx(
                      "input",
                      {
                        type: "text",
                        value: data.phone_number || "",
                        onChange: (e) => setData("phone_number", e.target.value),
                        className: "w-full rounded-xl border-none bg-gray-100 px-4 py-2 text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-[rgb(255,108,10)] focus:outline-none",
                        placeholder: "+92 319 0008924",
                        name: "phone_number",
                        autoComplete: "tel",
                        required: true
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsx("label", { className: "mb-2 block text-sm font-normal text-black", children: "Email Address" }),
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      type: "email",
                      value: data.email || "",
                      onChange: (e) => setData("email", e.target.value),
                      className: "w-full rounded-xl border-none bg-gray-100 px-4 py-2 text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-[rgb(255,108,10)] focus:outline-none",
                      placeholder: "Info@pandapatronage.com",
                      name: "email",
                      autoComplete: "email",
                      required: true
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsx("label", { className: "mb-2 block text-sm font-normal text-black", children: "Description" }),
                  /* @__PURE__ */ jsx(
                    "textarea",
                    {
                      value: data.message,
                      onChange: (e) => setData("message", e.target.value),
                      className: "min-h-[120px] w-full resize-none rounded-xl border-none bg-gray-100 px-4 py-2 text-sm outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-[rgb(255,108,10)] focus:outline-none",
                      placeholder: "How may we best assist you?",
                      name: "message",
                      required: true
                    }
                  )
                ] }),
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "submit",
                    disabled: processing,
                    className: "mt-2 w-full cursor-pointer rounded-xl bg-black py-2 text-sm font-light text-white shadow-md transition hover:bg-gray-900 focus:ring-2 focus:ring-orange-400/40 focus:outline-none disabled:opacity-60",
                    children: "Send message"
                  }
                )
              ]
            }
          )
        ]
      }
    )
  ] });
}
const DesktopHeader = ({ navLinks: navLinks2, activeLink }) => {
  const dotVariants = {
    rest: { left: "-10px", opacity: 0 },
    hover: {
      left: "50%",
      x: "-50%",
      opacity: 1,
      transition: { type: "spring", stiffness: 200, damping: 20 }
    }
  };
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const [ctaHovered, setCtaHovered] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs(
      "header",
      {
        className: `desktop:flex hidden items-center overflow-x-hidden ${scrolled ? "fixed left-1/2 z-50 mt-3 w-fit -translate-x-1/2 items-center gap-1 rounded-[16px] bg-[rgba(26,26,26,0.5)] p-2 backdrop-blur-[5px]" : "relative mx-auto h-min w-full max-w-[1200px] justify-between bg-transparent p-6"}`,
        children: [
          /* @__PURE__ */ jsx(
            Link$1,
            {
              href: route$1("home"),
              className: `flex-shrink-0 ${scrolled ? "p-1 pl-0" : "p-2"}`,
              children: /* @__PURE__ */ jsx(
                "img",
                {
                  src: "/images/misc/logo.png",
                  alt: "Panda Patronage Logo",
                  className: ` ${scrolled ? "size-[42px] object-contain" : "size-5 object-contain"} `
                }
              )
            }
          ),
          /* @__PURE__ */ jsxs(
            "div",
            {
              className: `flex items-center ${scrolled ? "items-stretch gap-1" : "gap-4"}`,
              children: [
                /* @__PURE__ */ jsx(
                  "nav",
                  {
                    className: `flex flex-shrink-0 ${scrolled ? "items-stretch rounded-xl bg-[#1f1f1f] p-1 pb-0" : "items-center"} `,
                    children: /* @__PURE__ */ jsx(
                      "ul",
                      {
                        className: `m-0 flex list-none items-center ${scrolled ? "gap-0" : "gap-1"} p-0`,
                        children: navLinks2.map(({ name, label, route: routeName }) => {
                          const isActive = name === activeLink;
                          const hasValidActive = navLinks2.some(
                            (link) => link.name === activeLink
                          );
                          if (isActive && hasValidActive) {
                            return /* @__PURE__ */ jsx(
                              "li",
                              {
                                className: `relative px-4 ${scrolled ? "pt-1 pb-2" : "py-2"} `,
                                children: /* @__PURE__ */ jsxs(
                                  "span",
                                  {
                                    className: `relative cursor-text text-sm font-medium ${scrolled ? "text-white" : "text-[#1f1f1f]"} `,
                                    children: [
                                      label,
                                      /* @__PURE__ */ jsx(
                                        "span",
                                        {
                                          className: `absolute bottom-[-5px] left-1/2 size-[3px] -translate-x-1/2 transform rounded-full ${scrolled ? "bg-white" : "bg-[#1f1f1f]"} `
                                        }
                                      )
                                    ]
                                  }
                                )
                              },
                              name
                            );
                          } else {
                            return /* @__PURE__ */ jsx(
                              motion.li,
                              {
                                className: `relative px-4 ${scrolled ? "pt-1 pb-2" : "py-2"} `,
                                initial: "rest",
                                whileHover: "hover",
                                animate: "rest",
                                children: /* @__PURE__ */ jsxs(
                                  Link$1,
                                  {
                                    href: route$1(routeName),
                                    className: `relative text-sm font-medium ${scrolled ? "text-white" : "text-[#1f1f1f]"} `,
                                    children: [
                                      label,
                                      /* @__PURE__ */ jsx(
                                        motion.span,
                                        {
                                          className: `absolute right-0 bottom-[-5px] left-0 size-[3px] rounded-full ${scrolled ? "bg-white" : "bg-[#8e8e8e]"} `,
                                          variants: dotVariants
                                        }
                                      )
                                    ]
                                  }
                                )
                              },
                              name
                            );
                          }
                        })
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    onMouseEnter: () => setCtaHovered(true),
                    onMouseLeave: () => setCtaHovered(false),
                    onClick: () => setContactOpen(true),
                    className: `relative cursor-pointer overflow-hidden ${scrolled ? "flex flex-col items-center rounded-xl bg-white px-5 py-3.5 text-[#1f1f1f]" : "rounded-lg bg-gray-900 px-0 py-1.5 text-white"} `,
                    children: /* @__PURE__ */ jsxs(
                      "div",
                      {
                        className: `relative flex items-center justify-center overflow-hidden ${scrolled ? "h-5 w-[57.981px] bg-white" : "h-6 w-[89.9px] bg-gray-900"} `,
                        children: [
                          /* @__PURE__ */ jsx(
                            motion.span,
                            {
                              initial: { y: "0%" },
                              animate: ctaHovered ? { y: "-100%" } : { y: "0%" },
                              transition: { duration: 0.45, ease: "easeInOut" },
                              className: `absolute inset-0 flex items-center justify-center rounded-[75%] text-sm font-medium ${scrolled ? "text-[#1f1f1f]" : "text-white"} `,
                              children: "Let's Talk"
                            }
                          ),
                          /* @__PURE__ */ jsx(
                            motion.span,
                            {
                              initial: { y: "100%" },
                              animate: ctaHovered ? { y: "0%" } : { y: "100%" },
                              transition: { duration: 0.45, ease: "easeInOut" },
                              className: `absolute inset-0 flex items-center justify-center rounded-[75%] text-sm font-medium ${scrolled ? "text-[#1f1f1f]" : "text-white"} `,
                              children: "Let's Talk"
                            }
                          )
                        ]
                      }
                    )
                  }
                )
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsx(
      ContactModal,
      {
        open: contactOpen,
        onClose: () => setContactOpen(false)
      }
    )
  ] });
};
const MobileHeader = ({ navLinks: navLinks2, activeLink }) => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const [ctaHovered, setCtaHovered] = useState(false);
  const [isOpen, toggleOpen] = useCycle(false, true);
  const [contactOpen, setContactOpen] = useState(false);
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);
  const menuItems = navLinks2.map(({ name, label, route: routeName }) => ({
    name,
    label,
    href: route$1(routeName)
  }));
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    isOpen && !scrolled && /* @__PURE__ */ jsx(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1, pointerEvents: "auto" },
        exit: { opacity: 0, pointerEvents: "none" },
        transition: { duration: 0.2 },
        className: "fixed right-0 left-0 z-30",
        style: {
          top: 84,
          // height of navbar in normal flow
          height: "calc(100vh - 84px)",
          pointerEvents: isOpen ? "auto" : "none"
        },
        "aria-hidden": !isOpen,
        children: /* @__PURE__ */ jsx(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0 },
            transition: { duration: 0.2 },
            className: "h-full w-full bg-white/60 backdrop-blur-sm"
          }
        )
      }
    ),
    isOpen && scrolled && /* @__PURE__ */ jsx(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1, pointerEvents: "auto" },
        exit: { opacity: 0, pointerEvents: "none" },
        transition: { duration: 0.2 },
        className: "fixed inset-0 z-30",
        style: { pointerEvents: isOpen ? "auto" : "none" },
        "aria-hidden": !isOpen,
        children: /* @__PURE__ */ jsx(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0 },
            transition: { duration: 0.2 },
            className: "absolute inset-0 h-full w-full bg-white/60 backdrop-blur-sm"
          }
        )
      }
    ),
    /* @__PURE__ */ jsxs(
      "header",
      {
        className: `desktop:hidden block w-full overflow-x-hidden ${scrolled ? "fixed top-0 left-0 z-50 w-full" : "relative"}`,
        children: [
          /* @__PURE__ */ jsxs(
            "div",
            {
              className: `flex items-center justify-between ${scrolled ? "mx-auto mt-3 h-[58px] w-2/3 gap-1 rounded-[16px] bg-[rgba(26,26,26,0.5)] p-2 backdrop-blur-[5px]" : "h-[84px] w-full bg-transparent p-4"} `,
              children: [
                /* @__PURE__ */ jsx(Link$1, { href: route$1("home"), className: "flex-shrink-0", children: /* @__PURE__ */ jsx(
                  "img",
                  {
                    src: "/images/misc/logo.png",
                    alt: "Panda Patronage Logo",
                    className: ` ${scrolled ? "size-[42px] object-contain" : "size-5 object-contain"} `
                  }
                ) }),
                /* @__PURE__ */ jsxs(
                  "div",
                  {
                    className: `flex items-center ${scrolled ? "gap-2" : "gap-8"}`,
                    children: [
                      /* @__PURE__ */ jsx(
                        "button",
                        {
                          onMouseEnter: () => setCtaHovered(true),
                          onMouseLeave: () => setCtaHovered(false),
                          onClick: () => setContactOpen(true),
                          className: `relative cursor-pointer overflow-hidden rounded-xl ${scrolled ? "bg-white px-5 py-3.5 text-[#1f1f1f]" : "bg-gray-900 px-0 py-1.5 text-white"} `,
                          children: /* @__PURE__ */ jsxs(
                            "div",
                            {
                              className: `relative flex items-center justify-center overflow-hidden ${scrolled ? "h-5 w-[57.981px] bg-white" : "h-6 w-[89.9px] bg-gray-900"} `,
                              children: [
                                /* @__PURE__ */ jsx(
                                  motion.span,
                                  {
                                    initial: { y: "0%" },
                                    animate: ctaHovered ? { y: "-100%" } : { y: "0%" },
                                    transition: {
                                      duration: 0.45,
                                      ease: "easeInOut"
                                    },
                                    className: `absolute inset-0 flex items-center justify-center rounded-[75%] text-sm font-medium ${scrolled ? "text-[#1f1f1f]" : "text-white"} `,
                                    children: "Let's Talk"
                                  }
                                ),
                                /* @__PURE__ */ jsx(
                                  motion.span,
                                  {
                                    initial: { y: "100%" },
                                    animate: ctaHovered ? { y: "0%" } : { y: "100%" },
                                    transition: {
                                      duration: 0.45,
                                      ease: "easeInOut"
                                    },
                                    className: `absolute inset-0 flex items-center justify-center rounded-[75%] text-sm font-medium ${scrolled ? "text-[#1f1f1f]" : "text-white"} `,
                                    children: "Let's Talk"
                                  }
                                )
                              ]
                            }
                          )
                        }
                      ),
                      /* @__PURE__ */ jsx(
                        ContactModal,
                        {
                          open: contactOpen,
                          onClose: () => setContactOpen(false)
                        }
                      ),
                      /* @__PURE__ */ jsx(
                        "button",
                        {
                          onClick: () => toggleOpen(),
                          className: `relative z-50 flex cursor-pointer items-center justify-center ${scrolled ? "rounded-lg bg-white p-2" : ""}`,
                          children: /* @__PURE__ */ jsxs("svg", { width: "30", height: "30", viewBox: "0 0 30 30", children: [
                            /* @__PURE__ */ jsx(
                              motion.line,
                              {
                                initial: {
                                  x1: 4,
                                  y1: 7,
                                  x2: 24,
                                  y2: 7,
                                  rotate: 0
                                },
                                animate: isOpen ? {
                                  y1: 15,
                                  y2: 15,
                                  rotate: 45,
                                  x1: 4,
                                  x2: 24
                                } : {
                                  y1: 7,
                                  y2: 7,
                                  rotate: 0,
                                  x1: 4,
                                  x2: 24
                                },
                                stroke: "hsl(0, 0%, 18%)",
                                strokeWidth: "3",
                                strokeLinecap: "round",
                                transition: {
                                  duration: 0.3,
                                  ease: "easeInOut"
                                },
                                style: { originX: 0.5, originY: 0.5 }
                              }
                            ),
                            /* @__PURE__ */ jsx(
                              motion.line,
                              {
                                initial: {
                                  x1: 4,
                                  y1: 15,
                                  x2: 24,
                                  y2: 15,
                                  opacity: 1
                                },
                                animate: isOpen ? { opacity: 0 } : {
                                  opacity: 1,
                                  x1: 4,
                                  x2: 24,
                                  y1: 15,
                                  y2: 15
                                },
                                stroke: "hsl(0, 0%, 18%)",
                                strokeWidth: "3",
                                strokeLinecap: "round",
                                transition: {
                                  duration: 0.2,
                                  ease: "easeInOut"
                                }
                              }
                            ),
                            /* @__PURE__ */ jsx(
                              motion.line,
                              {
                                initial: {
                                  x1: 4,
                                  y1: 23,
                                  x2: 24,
                                  y2: 23,
                                  rotate: 0
                                },
                                animate: isOpen ? {
                                  y1: 15,
                                  y2: 15,
                                  rotate: -45,
                                  x1: 4,
                                  x2: 24
                                } : {
                                  y1: 23,
                                  y2: 23,
                                  rotate: 0,
                                  x1: 4,
                                  x2: 24
                                },
                                stroke: "hsl(0, 0%, 18%)",
                                strokeWidth: "3",
                                strokeLinecap: "round",
                                transition: {
                                  duration: 0.3,
                                  ease: "easeInOut"
                                },
                                style: { originX: 0.5, originY: 0.5 }
                              }
                            )
                          ] })
                        }
                      )
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsx(
            motion.div,
            {
              initial: { height: 0, opacity: 0 },
              animate: isOpen ? { height: "auto", opacity: 1, display: "block" } : { height: 0, opacity: 0, display: "none" },
              transition: { duration: 0.4, ease: "easeInOut" },
              className: "fixed right-0 left-0 z-40 mx-2 mt-3 overflow-hidden rounded-2xl bg-neutral-900 p-6 shadow-lg",
              style: { top: scrolled ? 70 : 100 },
              children: /* @__PURE__ */ jsx("nav", { children: /* @__PURE__ */ jsx("ul", { className: "flex flex-col gap-6", children: menuItems.map((item) => /* @__PURE__ */ jsx("li", { className: "group relative", children: activeLink === item.name ? /* @__PURE__ */ jsxs(
                "span",
                {
                  className: `flex items-center gap-2 text-sm font-medium transition-colors duration-200 text-white`,
                  children: [
                    /* @__PURE__ */ jsx(
                      "span",
                      {
                        className: `mr-0 mb-[2.4px] size-[3px] rounded-full bg-white transition-all duration-200 opacity-100`
                      }
                    ),
                    item.label
                  ]
                }
              ) : /* @__PURE__ */ jsxs(
                Link$1,
                {
                  href: item.href,
                  onClick: () => toggleOpen(),
                  className: `flex items-center gap-2 text-sm font-medium transition-colors duration-200 text-neutral-300 hover:text-white`,
                  children: [
                    /* @__PURE__ */ jsx(
                      "span",
                      {
                        className: `mr-0 mb-[2.4px] size-[3px] rounded-full bg-white transition-all duration-200 opacity-0 group-hover:opacity-100`
                      }
                    ),
                    item.label
                  ]
                }
              ) }, item.name)) }) })
            }
          )
        ]
      }
    )
  ] });
};
const Footer = () => {
  return /* @__PURE__ */ jsxs(ScrollReveal, { className: "tablet:px-6 tablet:pt-12 m-4 flex flex-col justify-between rounded-2xl p-8 font-sans text-white [background:linear-gradient(-25deg,black_55%,#7c2d12_100%)]", children: [
    /* @__PURE__ */ jsxs("div", { className: "tablet:grid-cols-3 tablet:justify-between desktop:gap-12 desktop:pb-12 mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 pb-8", children: [
      /* @__PURE__ */ jsxs("div", { className: "tablet:col-span-1 flex flex-col", children: [
        /* @__PURE__ */ jsx(
          "img",
          {
            src: "/images/misc/footer-logo.png",
            alt: "Logo",
            className: "mb-3 h-10 w-32"
          }
        ),
        /* @__PURE__ */ jsx("p", { className: "max-w-sm text-sm leading-relaxed text-white", children: "Get in touch to find out more about digital experiences to effectively reach and engage customers and target audiences." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "tablet:flex tablet:flex-row tablet:justify-end tablet:gap-16 tablet:col-span-2 desktop:gap-20 grid grid-cols-2 gap-8", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { className: "mb-2 text-base font-semibold text-[#a7a7a7]", children: "Company" }),
          /* @__PURE__ */ jsxs("ul", { className: "space-y-1", children: [
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
              Link$1,
              {
                href: "/",
                className: "text-sm font-medium text-white transition-colors duration-300 hover:text-[rgb(255,108,10)]",
                children: "Home"
              }
            ) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
              Link$1,
              {
                href: "/about",
                className: "text-sm font-medium text-white transition-colors duration-300 hover:text-[rgb(255,108,10)]",
                children: "About"
              }
            ) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
              Link$1,
              {
                href: "/contact",
                className: "text-sm font-medium text-white transition-colors duration-300 hover:text-[rgb(255,108,10)]",
                children: "Contact"
              }
            ) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
              Link$1,
              {
                href: "/cases",
                className: "text-sm font-medium text-white transition-colors duration-300 hover:text-[rgb(255,108,10)]",
                children: "Cases"
              }
            ) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
              Link$1,
              {
                href: "/blog",
                className: "text-sm font-medium text-white transition-colors duration-300 hover:text-[rgb(255,108,10)]",
                children: "Article"
              }
            ) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { className: "mb-2 text-base font-semibold text-[#a7a7a7]", children: "Legal" }),
          /* @__PURE__ */ jsxs("ul", { className: "space-y-1", children: [
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
              Link$1,
              {
                href: "/privacy-policy",
                className: "text-sm font-medium text-white transition-colors duration-300 hover:text-[rgb(255,108,10)]",
                children: "Privacy Policy"
              }
            ) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
              Link$1,
              {
                href: "/licensing",
                className: "text-sm font-medium text-white transition-colors duration-300 hover:text-[rgb(255,108,10)]",
                children: "Licensing"
              }
            ) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
              Link$1,
              {
                href: "/terms-of-use",
                className: "text-sm font-medium text-white transition-colors duration-300 hover:text-[rgb(255,108,10)]",
                children: "Terms of Use"
              }
            ) })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "mt-auto w-full", children: /* @__PURE__ */ jsxs("div", { className: "tablet:flex-row desktop:gap-0 desktop:justify-between flex w-full flex-col items-start justify-between gap-8 border-t border-gray-800 px-2 py-3", children: [
      /* @__PURE__ */ jsx("p", { className: "text-left text-sm text-gray-500", children: "© Panda-Patronage 2025" }),
      /* @__PURE__ */ jsxs("div", { className: "flex space-x-4", children: [
        /* @__PURE__ */ jsx(
          "a",
          {
            href: "#",
            className: "text-sm font-medium text-white transition-colors duration-300 hover:text-[rgb(255,108,10)]",
            children: /* @__PURE__ */ jsx(TwitterLogoIcon, { size: 20, weight: "duotone" })
          }
        ),
        /* @__PURE__ */ jsx(
          "a",
          {
            href: "#",
            className: "text-sm font-medium text-white transition-colors duration-300 hover:text-[rgb(255,108,10)]",
            children: /* @__PURE__ */ jsx(DribbbleLogoIcon, { size: 20, weight: "duotone" })
          }
        ),
        /* @__PURE__ */ jsx(
          "a",
          {
            href: "#",
            className: "text-sm font-medium text-white transition-colors duration-300 hover:text-[rgb(255,108,10)]",
            children: /* @__PURE__ */ jsx(LinkedinLogoIcon, { size: 20, weight: "duotone" })
          }
        )
      ] })
    ] }) })
  ] });
};
const SkipLink = () => {
  return /* @__PURE__ */ jsx(
    "a",
    {
      href: "#main-content",
      className: "sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-blue-600 focus:text-white focus:px-4 focus:py-2 focus:rounded focus:outline-none focus:ring-2 focus:ring-blue-500",
      children: "Skip to main content"
    }
  );
};
const navLinks = [
  {
    name: "home",
    label: "Home",
    route: "home",
    href: () => route$1("home")
  },
  {
    name: "cases",
    label: "Cases",
    route: "cases",
    href: () => route$1("cases")
  },
  {
    name: "about",
    label: "About",
    route: "about",
    href: () => route$1("about")
  },
  {
    name: "blog",
    label: "Blog",
    route: "blog",
    href: () => route$1("blog")
  },
  {
    name: "contact",
    label: "Contact",
    route: "contact",
    href: () => route$1("contact")
  }
];
const getActiveNavItem = (currentRouteName) => {
  if (!currentRouteName) return null;
  const directMatch = navLinks.find((link) => link.route === currentRouteName);
  if (directMatch) return directMatch.name;
  const nestedMatch = navLinks.find(
    (link) => currentRouteName.startsWith(link.name + ".")
  );
  if (nestedMatch) return nestedMatch.name;
  return null;
};
const Layout = ({ children }) => {
  const page = usePage();
  const { url, currentRouteName } = page.props;
  const activeLink = getActiveNavItem(currentRouteName);
  const isHome = currentRouteName === "home";
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth"
    });
  }, [url]);
  return /* @__PURE__ */ jsxs(
    "div",
    {
      className: `relative ${isHome ? "bg-[rgb(245,246,249)]" : "bg-white"}`,
      children: [
        /* @__PURE__ */ jsx(SkipLink, {}),
        /* @__PURE__ */ jsx(DesktopHeader, { navLinks, activeLink }),
        /* @__PURE__ */ jsx(MobileHeader, { navLinks, activeLink }),
        /* @__PURE__ */ jsx("main", { id: "main-content", role: "main", children }),
        /* @__PURE__ */ jsx(Footer, {}),
        /* @__PURE__ */ jsx(
          Toaster,
          {
            position: "top-center",
            toastOptions: {
              duration: 4e3,
              style: {
                background: "#ffffff",
                color: "#1f2937",
                border: "1px solid #e5e7eb",
                borderRadius: "12px",
                boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                padding: "16px",
                fontSize: "14px",
                fontWeight: "500"
              },
              success: {
                iconTheme: {
                  primary: "#56d08a",
                  secondary: "#ffffff"
                }
              }
            }
          }
        )
      ]
    }
  );
};
function render(page) {
  return createInertiaApp({
    page,
    render: renderToString,
    resolve: (name) => {
      const pages = /* @__PURE__ */ Object.assign({ "./pages/About.jsx": __vite_glob_0_0, "./pages/Admin/Articles/Create.jsx": __vite_glob_0_1, "./pages/Admin/Articles/Edit.jsx": __vite_glob_0_2, "./pages/Admin/Articles/Index.jsx": __vite_glob_0_3, "./pages/Admin/Authors/Create.jsx": __vite_glob_0_4, "./pages/Admin/Authors/Edit.jsx": __vite_glob_0_5, "./pages/Admin/Authors/Index.jsx": __vite_glob_0_6, "./pages/Admin/BlogTags/Create.jsx": __vite_glob_0_7, "./pages/Admin/BlogTags/Edit.jsx": __vite_glob_0_8, "./pages/Admin/BlogTags/Index.jsx": __vite_glob_0_9, "./pages/Admin/Cases/Create.jsx": __vite_glob_0_10, "./pages/Admin/Cases/Edit.jsx": __vite_glob_0_11, "./pages/Admin/Cases/Index.jsx": __vite_glob_0_12, "./pages/Admin/ContactQueries/Index.jsx": __vite_glob_0_13, "./pages/Admin/Dashboard.jsx": __vite_glob_0_14, "./pages/Admin/Login.jsx": __vite_glob_0_15, "./pages/Admin/PortfolioTags/Create.jsx": __vite_glob_0_16, "./pages/Admin/PortfolioTags/Edit.jsx": __vite_glob_0_17, "./pages/Admin/PortfolioTags/Index.jsx": __vite_glob_0_18, "./pages/Admin/Profile/ChangePassword.jsx": __vite_glob_0_19, "./pages/BlogDetailDynamic.jsx": __vite_glob_0_20, "./pages/Blogs.jsx": __vite_glob_0_21, "./pages/CaseDetail.jsx": __vite_glob_0_22, "./pages/Cases.jsx": __vite_glob_0_23, "./pages/Contact.jsx": __vite_glob_0_24, "./pages/Home.jsx": __vite_glob_0_25, "./pages/Licensing.jsx": __vite_glob_0_26, "./pages/NotFound.jsx": __vite_glob_0_27, "./pages/PrivacyPolicy.jsx": __vite_glob_0_28, "./pages/TermsOfUse.jsx": __vite_glob_0_29 });
      const pageComponent = pages[`./pages/${name}.jsx`];
      const isAdminRoute = name.startsWith("Admin/") && name !== "Admin/Login";
      const isAdminLogin = name === "Admin/Login";
      pageComponent.default.layout = pageComponent.default.layout || ((page2) => {
        if (isAdminRoute) {
          return /* @__PURE__ */ jsx(AdminLayout, { children: page2 });
        } else if (isAdminLogin) {
          return page2;
        } else {
          return /* @__PURE__ */ jsx(Layout, { children: page2 });
        }
      });
      return pageComponent;
    },
    setup: ({ App, props }) => /* @__PURE__ */ jsx(App, { ...props })
  });
}
export {
  render as default
};
