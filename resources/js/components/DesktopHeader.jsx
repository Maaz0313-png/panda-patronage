import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link, router } from "@inertiajs/react";
import { route } from "ziggy-js";
import ContactModal from "./ContactModal";

const DesktopHeader = ({ navLinks, activeLink }) => {
    // 1) Dot‐animation (unchanged)
    const dotVariants = {
        rest: { left: "-10px", opacity: 0 },
        hover: {
            left: "50%",
            x: "-50%",
            opacity: 1,
            transition: { type: "spring", stiffness: 200, damping: 20 },
        },
    };

    // 2) Use centralized navigation links

    // 3) Track scroll state
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 0);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // 4) Track CTA hover (unchanged)
    const [ctaHovered, setCtaHovered] = useState(false);
    const [contactOpen, setContactOpen] = useState(false);

    return (
        <>
        <header
            className={`desktop:flex hidden items-center overflow-x-hidden ${
                scrolled
                    ? "fixed left-1/2 z-50 mt-3 w-fit -translate-x-1/2 items-center gap-1 rounded-[16px] bg-[rgba(26,26,26,0.5)] p-2 backdrop-blur-[5px]"
                    : "relative mx-auto h-min w-full max-w-[1200px] justify-between bg-transparent p-6"
            }`}
        >
            {/* ==== LOGO ==== */}
            <Link
                href={route("home")}
                className={`flex-shrink-0 ${scrolled ? "p-1 pl-0" : "p-2"}`}
            >
                <img
                    src="/images/misc/logo.png"
                    alt="Panda Patronage Logo"
                    className={` ${
                        scrolled
                            ? "size-[42px] object-contain"
                            : "size-5 object-contain"
                    } `}
                />
            </Link>

            {/* ==== NAV LINKS + CTA ==== */}
            <div
                className={`flex items-center ${
                    scrolled ? "items-stretch gap-1" : "gap-4"
                }`}
            >
                {/* ----- NAV LINKS GROUP ----- */}
                <nav
                    className={`flex flex-shrink-0 ${
                        scrolled
                            ? "items-stretch rounded-xl bg-[#1f1f1f] p-1 pb-0"
                            : "items-center"
                    } `}
                >
                    <ul
                        className={`m-0 flex list-none items-center ${
                            scrolled ? "gap-0" : "gap-1"
                        } p-0`}
                    >
                        {navLinks.map(({ name, label, route: routeName }) => {
                            const isActive = name === activeLink;
                            const hasValidActive = navLinks.some(
                                (link) => link.name === activeLink,
                            );

                            if (isActive && hasValidActive) {
                                return (
                                    <li
                                        className={`relative px-4 ${
                                            scrolled ? "pt-1 pb-2" : "py-2"
                                        } `}
                                        key={name}
                                    >
                                        <span
                                            className={`relative cursor-text text-sm font-medium ${
                                                scrolled
                                                    ? "text-white"
                                                    : "text-[#1f1f1f]"
                                            } `}
                                        >
                                            {label}
                                            <span
                                                className={`absolute bottom-[-5px] left-1/2 size-[3px] -translate-x-1/2 transform rounded-full ${
                                                    scrolled
                                                        ? "bg-white"
                                                        : "bg-[#1f1f1f]"
                                                } `}
                                            />
                                        </span>
                                    </li>
                                );
                            } else {
                                return (
                                    <motion.li
                                        className={`relative px-4 ${
                                            scrolled ? "pt-1 pb-2" : "py-2"
                                        } `}
                                        key={name}
                                        initial="rest"
                                        whileHover="hover"
                                        animate="rest"
                                    >
                                        <Link
                                            href={route(routeName)}
                                            className={`relative text-sm font-medium ${
                                                scrolled
                                                    ? "text-white"
                                                    : "text-[#1f1f1f]"
                                            } `}
                                        >
                                            {label}
                                            {/* Show the dot on hover for all non-active links */}
                                            <motion.span
                                                className={`absolute right-0 bottom-[-5px] left-0 size-[3px] rounded-full ${
                                                    scrolled
                                                        ? "bg-white"
                                                        : "bg-[#8e8e8e]"
                                                } `}
                                                variants={dotVariants}
                                            />
                                        </Link>
                                    </motion.li>
                                );
                            }
                        })}
                    </ul>
                </nav>

                {/* ----- CTA BUTTON ----- */}
                <button
                    onMouseEnter={() => setCtaHovered(true)}
                    onMouseLeave={() => setCtaHovered(false)}
                    onClick={() => setContactOpen(true)}
                    className={`relative cursor-pointer overflow-hidden ${
                        scrolled
                            ? "flex flex-col items-center rounded-xl bg-white px-5 py-3.5 text-[#1f1f1f]"
                            : "rounded-lg bg-gray-900 px-0 py-1.5 text-white"
                    } `}
                >
                    <div
                        className={`relative flex items-center justify-center overflow-hidden ${
                            scrolled
                                ? "h-5 w-[57.981px] bg-white"
                                : "h-6 w-[89.9px] bg-gray-900"
                        } `}
                    >
                        <motion.span
                            initial={{ y: "0%" }}
                            animate={ctaHovered ? { y: "-100%" } : { y: "0%" }}
                            transition={{ duration: 0.45, ease: "easeInOut" }}
                            className={`absolute inset-0 flex items-center justify-center rounded-[75%] text-sm font-medium ${
                                scrolled ? "text-[#1f1f1f]" : "text-white"
                            } `}
                        >
                            Let&apos;s Talk
                        </motion.span>
                        <motion.span
                            initial={{ y: "100%" }}
                            animate={ctaHovered ? { y: "0%" } : { y: "100%" }}
                            transition={{ duration: 0.45, ease: "easeInOut" }}
                            className={`absolute inset-0 flex items-center justify-center rounded-[75%] text-sm font-medium ${
                                scrolled ? "text-[#1f1f1f]" : "text-white"
                            } `}
                        >
                            Let&apos;s Talk
                        </motion.span>
                    </div>
                </button>
                
            </div>
        </header>
        <ContactModal
                    open={contactOpen}
                    onClose={() => setContactOpen(false)}
                />
                </>
    );
};

export default DesktopHeader;
