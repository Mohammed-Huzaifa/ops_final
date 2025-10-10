"use client";

import { useMemo, useState, useEffect, useCallback, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { motion, AnimatePresence } from "framer-motion";
import BlogPostsMobile from "./Blogposts.mobile";
import CtaSectionMobile from "../Home02/mobile/CtaSection.mobile";
import HeaderLight from "../Home02/HeaderLight";

/** Animation variants - matching Header.jsx patterns */
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.5,
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: "easeOut"
    }
  }
};

export default function InsightsMobile({ page }) {
  const pf = page?.fields || {};
  const heading = pf.heading || pf.title || "";
  const subheading = pf.subheading || null;

  const searchParams = useSearchParams();
  const router = useRouter();

  // Country-based filtering state
  const [userCountry, setUserCountry] = useState('CA'); // Default to Canada

  // Fetch user's country on component mount
  useEffect(() => {
    const fetchUserCountry = async () => {
      try {
        const response = await fetch('/api/country', {
          cache: 'no-store'
        });
        if (response.ok) {
          const data = await response.json();
          setUserCountry(data.country);
        }
      } catch (error) {
        console.warn('Failed to fetch user country:', error);
        // Keep default to Canada
      }
    };
    
    fetchUserCountry();
  }, []);

  // Use categoriesList and tagsList directly from pf object
  const categories = useMemo(() => {
    const categoriesList = pf.categoriesList || [];
    return categoriesList
      .filter((category) => category && typeof category === 'string')
      .map((category, index) => ({
        id: `category-${index}`,
        title: category,
        slug: category.toLowerCase().replace(/\s+/g, '-'),
      }))
      .slice(0, 4); // Limit to 4 categories as before
  }, [pf.categoriesList]);

  const tags = useMemo(() => {
    const tagsList = pf.tagsList || [];
    return tagsList
      .filter((tag) => tag && typeof tag === 'string')
      .map((tag, index) => ({
        id: `tag-${index}`,
        title: tag,
        slug: tag.toLowerCase().replace(/\s+/g, '-'),
      }));
  }, [pf.tagsList]);

  // -------- Pagination state (12 posts per page) --------
  const allPosts = useMemo(() => {
    const posts = Array.isArray(pf.posts) ? pf.posts : [];
    
    // First filter by country
    const countryFilteredPosts = posts.filter(post => {
      const postCountry = post?.fields?.country;
      if (!postCountry) return true; // Include posts without country field
      
      // Include posts that are for 'all' countries
      if (postCountry === 'all') return true;
      
      // Include posts that match the user's country
      return postCountry === userCountry.toLowerCase();
    });
    
    // Then sort posts by date (newest to oldest), posts without dates go to end
    return countryFilteredPosts.sort((a, b) => {
      const getDate = (post) => {
        const dateStr = post?.fields?.date;
        if (dateStr) {
          const date = new Date(dateStr);
          if (!isNaN(date.getTime())) {
            return date;
          }
        }
        return null; // No valid date
      };
      
      const dateA = getDate(a);
      const dateB = getDate(b);
      
      // If both have dates, sort by date (newest first)
      if (dateA && dateB) {
        return dateB - dateA;
      }
      
      // If only one has a date, the one with date comes first
      if (dateA && !dateB) return -1;
      if (!dateA && dateB) return 1;
      
      // If neither has a date, maintain original order
      return 0;
    });
  }, [pf.posts, userCountry]);
  const pageSize = 12;
  const [pageIndex, setPageIndex] = useState(0);

  // Helper functions for data extraction
  const getPostCategories = (post) => {
    const categories = post?.fields?.categoriesList || post?.fields?.categories || [];
    return Array.isArray(categories) ? categories : [];
  };

  const getPostTags = (post) => {
    const tags = post?.fields?.tagsList || post?.fields?.tags || [];
    return Array.isArray(tags) ? tags : [];
  };

  // Rich text to plain text converter
  const richToPlain = (node) => {
  if (!node) return "";
  const t = node?.nodeType;
  if (t === "text") return node.value || "";
  const kids = node.content || [];
  return kids.map(richToPlain).join("");
  };

  // Helper function for case-insensitive string comparison
  const isSameString = (str1, str2) => {
    if (!str1 || !str2) return false;
    return str1.toLowerCase() === str2.toLowerCase();
  };

  const getSearchableContent = (post) => {
    const title = post?.fields?.postTitle || post?.fields?.title || "";
    
    // Handle rich text excerpts
    const excerptField = post?.fields?.exercpt;
    let excerpt = "";
    if (excerptField) {
      if (typeof excerptField === "string") {
        excerpt = excerptField;
      } else {
        try {
          excerpt = richToPlain(excerptField).trim();
  } catch {
          excerpt = "";
        }
      }
    }
    
    return `${title} ${excerpt}`.toLowerCase();
  };

  // Single-selection state for filters
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedTag, setSelectedTag] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  // No one-time init flag; we always respond to URL changes
  
  // Mobile-specific state
  const [isTagDropdownOpen, setIsTagDropdownOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [searchHistory, setSearchHistory] = useState([]);
  const searchInputRef = useRef(null);
  const searchDropdownRef = useRef(null);
  const tagDropdownRef = useRef(null);

  // Always react to URL parameters (q, category, tag) and clear them immediately
  useEffect(() => {
    const urlSearchQuery = searchParams.get('q');
    const urlCategoryQuery = searchParams.get('category');
    const urlTagQuery = searchParams.get('tag');

    if (!urlSearchQuery && !urlCategoryQuery && !urlTagQuery) return;

    if (urlSearchQuery) {
      setSearchQuery(urlSearchQuery);
      setDebouncedSearch(urlSearchQuery);
    }

    if (urlCategoryQuery) {
      const matchingCategory = categories.find(cat => 
        isSameString(cat.title, urlCategoryQuery) || isSameString(cat.slug, urlCategoryQuery)
      );
      if (matchingCategory) {
        setSelectedCategory(matchingCategory.title || matchingCategory.slug);
      }
    }

    if (urlTagQuery) {
      const matchingTag = tags.find(tag => 
        isSameString(tag.title, urlTagQuery) || isSameString(tag.slug, urlTagQuery)
      );
      if (matchingTag) {
        setSelectedTag(matchingTag.title || matchingTag.slug);
      }
    }

    setPageIndex(0);
    router.replace('/insights', { scroll: false });
  }, [searchParams, categories, tags, router]);

  // Load search history from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem("og:searchHistory");
      if (raw) {
        const parsed = JSON.parse(raw);
        setSearchHistory(Array.isArray(parsed) ? parsed.slice(0, 4) : []);
      }
    } catch {}
  }, []);

  // Debounced search effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Calculate filtered posts (same logic as desktop)
  const filteredPosts = useMemo(() => {
    let filtered = [...allPosts];

    if (selectedCategory) {
      filtered = filtered.filter(post => {
        const postCategories = getPostCategories(post);
        return postCategories.some(category => isSameString(category, selectedCategory));
      });
    }

    if (selectedTag) {
      filtered = filtered.filter(post => {
        const postTags = getPostTags(post);
        const hasMatch = postTags.some(tag => isSameString(tag, selectedTag));
        if (hasMatch) {
        }
        return hasMatch;
      });
    }

    if (debouncedSearch.trim()) {
      const searchLower = debouncedSearch.toLowerCase();
      filtered = filtered.filter(post => {
        const searchableContent = getSearchableContent(post);
        return searchableContent.includes(searchLower);
      });
    }

    return filtered;
  }, [allPosts, selectedCategory, selectedTag, debouncedSearch]);

  // Calculate available tags based on selected category
  const availableTags = useMemo(() => {
    let tagsToReturn;
    
    if (!selectedCategory) {
      tagsToReturn = tags;
    } else {
      const postsToCheck = allPosts.filter(post => {
        const postCategories = getPostCategories(post);
        return postCategories.some(category => isSameString(category, selectedCategory));
      });

      const tagSet = new Set();
      postsToCheck.forEach(post => {
        const postTags = getPostTags(post);
        postTags.forEach(tag => {
          if (tag && typeof tag === 'string') {
            tagSet.add(tag);
          }
        });
      });

      tagsToReturn = Array.from(tagSet).map(tagString => ({
        id: tagString,
        title: tagString,
        slug: tagString
      }));
    }
    
    // Filter out any "All" tags to prevent duplication with our manual "All" option
    return tagsToReturn.filter(tag => 
      !isSameString(tag.title, 'All') && 
      !isSameString(tag.slug, 'All')
    );
  }, [allPosts, selectedCategory, tags]);

  // Pagination logic
  const filteredPageCount = filteredPosts.length === 0 ? 0 : Math.max(1, Math.ceil(filteredPosts.length / pageSize));
  const currentFilteredPageIndex = Math.min(pageIndex, Math.max(0, filteredPageCount - 1));

  const paginatedPosts = useMemo(() => {
    const start = currentFilteredPageIndex * pageSize;
    return filteredPosts.slice(start, start + pageSize);
  }, [filteredPosts, currentFilteredPageIndex]);

  // Handler functions
  const handleCategorySelect = useCallback((categorySlug) => {
    if (categorySlug === null) {
      setSelectedCategory(null);
    } else if (selectedCategory === categorySlug) {
      setSelectedCategory(null);
    } else {
      setSelectedCategory(categorySlug);
      if (selectedTag && categorySlug) {
        const postsInCategory = allPosts.filter(post => {
          const postCategories = getPostCategories(post);
          return postCategories.some(category => isSameString(category, categorySlug));
        });
        
        const tagsInCategory = new Set();
        postsInCategory.forEach(post => {
          const postTags = getPostTags(post);
          postTags.forEach(tag => {
            if (tag && typeof tag === 'string') {
              tagsInCategory.add(tag.toLowerCase());
            }
          });
        });
        
        if (!tagsInCategory.has(selectedTag.toLowerCase())) {
          setSelectedTag(null);
        }
      }
    }
    setPageIndex(0);
  }, [selectedCategory, selectedTag, allPosts]);

  const handleTagSelect = useCallback((tagSlug) => {
    if (tagSlug === null) {
      setSelectedTag(null);
    } else if (selectedTag === tagSlug) {
      setSelectedTag(null);
    } else {
      setSelectedTag(tagSlug);
    }
    setIsTagDropdownOpen(false);
    setPageIndex(0);
  }, [selectedTag]);

  const handleSearchChange = useCallback((event) => {
    setSearchQuery(event.target.value);
    setPageIndex(0);
  }, []);

  const handleSearchFocus = useCallback(() => {
    setIsSearchFocused(true);
  }, []);

  const handleSearchHistorySelect = useCallback((term) => {
    setSearchQuery(term);
    setIsSearchFocused(false);
    setPageIndex(0);
  }, []);

  const clearSearch = useCallback(() => {
    setSearchQuery("");
    setPageIndex(0);
  }, []);

  // Pagination handlers
  const goPrev = () => setPageIndex((p) => Math.max(0, p - 1));
  const goNext = () => setPageIndex((p) => Math.min(Math.max(0, filteredPageCount - 1), p + 1));

  // Handle dropdown outside clicks
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (tagDropdownRef.current && !tagDropdownRef.current.contains(event.target)) {
        setIsTagDropdownOpen(false);
      }
      if (
        searchDropdownRef.current &&
        !searchDropdownRef.current.contains(event.target) &&
        searchInputRef.current &&
        !searchInputRef.current.contains(event.target)
      ) {
        setIsSearchFocused(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Reset page index if beyond bounds
  useEffect(() => {
    if (filteredPageCount > 0 && pageIndex >= filteredPageCount) {
      setPageIndex(Math.max(0, filteredPageCount - 1));
    }
  }, [filteredPageCount, pageIndex]);

  return (
    <>
      <HeaderLight />
      <main className="relative w-full bg-white text-[#141414]">
        {/* ===== MOBILE HERO ===== */}
        <section className="relative isolate z-10 w-full overflow-visible">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src="/assets/videos/white.mp4"
            autoPlay
            loop
            muted
            playsInline
          />
          <div className="pointer-events-none absolute inset-0 bg-white/70" />

          <div className="relative z-10 w-full px-8 pt-[100px] pb-8">
            {/* Breadcrumb Navigation */}
            <div className="max-md:hidden mb-8 text-[14px] leading-[18px]">
              <span className="text-[#7A7A7A]">Insights</span>
            </div>

            {/* Mobile Heading / Subheading */}
            <div className="w-full flex flex-col gap-6">
              <h1
                className="text-[28px] text-center leading-[135%] font-light tracking-[-0.01em]"
                style={{ fontFamily: "Test Sohne Breit, TestSohne, sans-serif" }}
              >
                {heading}
              </h1>

              {subheading && (
                <div
                  className="text-[16px] text-center leading-[24px] font-normal"
                  style={{ fontFamily: "Test Sohne, sans-serif" }}
                >
                  {documentToReactComponents(subheading)}
                </div>
              )}
            </div>

            {/* Horizontal Scroll Categories inside rounded container (match desktop style) */}
            {categories.length > 0 && (
              <div
                className="mt-8 -mx-4 w-[calc(100%+32px)] h-[74px] rounded-[380px] border border-[#F2F2F2] bg-white/30 backdrop-blur-[3.42px] p-1.5 overflow-hidden"
                style={{
                  boxShadow:
                    "inset 0 0.6px 3.5px rgba(0,0,0,0.15), 0 6.459px 14px rgba(0,0,0,0.10)",
                }}
              >
                <div 
                  className="flex gap-2 h-full overflow-x-auto scrollbar-hide px-3 snap-x snap-mandatory"
                  style={{
                    scrollBehavior: 'smooth',
                    scrollSnapType: 'x mandatory',
                    WebkitOverflowScrolling: 'touch'
                  }}
                >
                  {categories.map((c, i) => {
                    const isSelected = isSameString(selectedCategory, c.slug) || isSameString(selectedCategory, c.title);
                    return (
                      <label
                        key={c.id || c.slug || i}
                        className="flex-shrink-0 flex items-center justify-center cursor-pointer snap-center"
                        onClick={(e) => {
                          e.preventDefault();
                          handleCategorySelect(c.slug || c.title);
                        }}
                        ref={(el) => {
                          if (isSelected && el) {
                            // Center the selected item
                            setTimeout(() => {
                              el.scrollIntoView({
                                behavior: 'smooth',
                                block: 'nearest',
                                inline: 'center'
                              });
                            }, 100);
                          }
                        }}
                      >
                        <input
                          type="radio"
                          name="insights-category-mobile"
                          value={c.slug || c.title}
                          checked={isSelected}
                          onChange={() => {}} // Disabled - handled by label click
                          className="peer sr-only"
                        />
                        {/* Shows a thin gradient ring ONLY when selected - with smooth animation */}
                        <span
                          className="
                            p-[1.1px] rounded-[28.8px]
                            transition-all duration-500 ease-out
                            bg-transparent
                            peer-checked:bg-[linear-gradient(268deg,#59B3E4_0%,#0E3EAF_100%)]
                          "
                        >
                          {/* Inner pill: opaque (no gradient bleed), no shadow */}
                          <span
                            className="
                              h-[57px] px-[16px] flex items-center justify-center
                              rounded-[28.8px]
                              bg-white
                              border border-transparent shadow-none
                              transition-transform duration-500 ease-out
                              peer-checked:scale-[1.02]
                            "
                          >
                            <span
                              className="text-[18px] leading-[24px] font-normal whitespace-nowrap transition-colors duration-500 ease-out"
                              style={{ fontFamily: 'Test Sohne Breit, TestSohne, sans-serif' }}
                            >
                              {c.title}
                            </span>
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
          </div>
        )}

            {/* Tag Filter and Search Input - Side by Side */}
            <div className="mt-8 sticky top-[64px] z-20 bg-white/80 backdrop-blur-sm">
              <div className="flex gap-4">
                {/* Tag Dropdown - 50% width */}
                <div className="w-1/2 relative" ref={tagDropdownRef}>
                  <button
                    onClick={() => setIsTagDropdownOpen(!isTagDropdownOpen)}
                    className="flex items-center justify-between w-full h-[48px] py-3 border-b-2 border-black bg-transparent hover:bg-white/20 transition-colors"
                  >
                    <span
                      className="text-[16px] leading-[24px] text-[#141414] truncate pr-2"
                      style={{ fontFamily: "Test Sohne Breit, TestSohne, sans-serif" }}
                    >
                      {selectedTag || 'All'}
                    </span>
                    <svg
                      className={`w-4 h-4 transition-transform ${isTagDropdownOpen ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="#141414"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {/* Dropdown Menu */}
                  <AnimatePresence>
                    {isTagDropdownOpen && (
                      <motion.div 
                        className="absolute top-full left-0 right-0 mt-2 bg-white/95 backdrop-blur-sm border border-[#F2F2F2] rounded-[12px] shadow-[0_8px_24px_rgba(0,0,0,0.12)] z-[60] max-h-[240px] overflow-y-auto"
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        variants={containerVariants}
                      >
                        <div className="py-2">
                          <motion.button
                            onClick={() => handleTagSelect(null)}
                            className={`w-full px-8 py-3 text-left hover:bg-white/60 transition-colors ${
                              !selectedTag ? 'bg-white/80 text-[#217598] font-semibold' : 'text-[#141414]'
                            }`}
                            style={{ fontFamily: "Test Sohne Breit, TestSohne, sans-serif" }}
                            variants={itemVariants}
                          >
                            <span className="text-[16px] leading-[24px]">All</span>
                          </motion.button>
                          {availableTags.map((tag, i) => (
                            <motion.button
                              key={tag.id || tag.slug || i}
                              onClick={() => handleTagSelect(tag.title)}
                              className={`w-full px-8 py-3 text-left hover:bg-white/60 transition-colors ${
                                isSameString(selectedTag, tag.title) 
                                  ? 'bg-white/80 text-[#217598] font-semibold' 
                                  : 'text-[#141414]'
                              }`}
                              style={{ fontFamily: "Test Sohne Breit, TestSohne, sans-serif" }}
                              variants={itemVariants}
                            >
                              <span className="text-[16px] leading-[24px]">{tag.title}</span>
                            </motion.button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Search Input - 50% width */}
                <div className="w-1/2 relative">
                  <div className="relative">
                    <input
                      ref={searchInputRef}
                      type="text"
                      // placeholder="Search"
                      aria-label="Search"
                      value={searchQuery}
                      onChange={handleSearchChange}
                      onFocus={handleSearchFocus}
                      className="w-full h-[48px] px-0 text-black pr-10 bg-transparent border-b-2 rounded-none border-black outline-none focus:border-[#217598] transition-colors text-[16px] leading-[24px] placeholder:text-black overflow-hidden whitespace-nowrap"
                      style={{ fontFamily: "TestSohne, sans-serif", color: "#000" }}
                    />
                    
                    {/* Search icon or clear button */}
                    <div className="absolute right-0 top-1/2 -translate-y-1/2">
                      {searchQuery ? (
                        <button
                          onClick={clearSearch}
                          className="flex items-center justify-center w-5 h-5 hover:opacity-70 transition-opacity"
                          aria-label="Clear search"
                          type="button"
                        >
                          <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
                            <path
                              d="M15 5L5 15M5 5L15 15"
                              stroke="black"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </button>
                      ) : (
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 18 18"
                          fill="none"
                          className=""
                        >
                          <path
                            d="M13.893 13.92L16.973 17M16 8.5C16 10.4891 15.2098 12.3968 13.8033 13.8033C12.3968 15.2098 10.4891 16 8.5 16C6.51088 16 4.60322 15.2098 3.1967 13.8033C1.79018 12.3968 1 10.4891 1 8.5C1 6.51088 1.79018 4.60322 3.1967 3.1967C4.60322 1.79018 6.51088 1 8.5 1C10.4891 1 12.3968 1.79018 13.8033 3.1967C15.2098 4.60322 16 6.51088 16 8.5Z"
                            stroke="black"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </div>
                  </div>

                  {/* Search History Dropdown */}
                  {isSearchFocused && searchHistory.length > 0 && (
                    <div
                      ref={searchDropdownRef}
                      className="absolute top-full left-0 right-0 z-50 mt-1 bg-white border border-[#E5E5E5] rounded-lg shadow-lg overflow-hidden"
                    >
                      <div className="py-2">
                        {searchHistory.slice(0, 4).map((term, i) => (
                          <button
                            key={`${term}-${i}`}
                            type="button"
                            onClick={() => handleSearchHistorySelect(term)}
                            className="w-full px-8 py-3 text-left hover:bg-[#F8F8F8] transition-colors group flex items-center gap-3"
                          >
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 19 19"
                              fill="none"
                              className="opacity-40 group-hover:opacity-60 transition-opacity"
                            >
                              <path
                                d="M14.393 14.42L17.473 17.5M9.5 16C12.538 16 15 13.538 15 10.5C15 7.462 12.538 5 9.5 5C6.462 5 4 7.462 4 10.5C4 13.538 6.462 16 9.5 16Z"
                                stroke="#141414"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                            <span
                              className="text-[16px] leading-[24px] text-[#141414] group-hover:text-black transition-colors"
                              style={{ fontFamily: "Test Sohne, sans-serif" }}
                            >
                              {term}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
                    </div>
        </section>

        {/* ===== Mobile Blog Posts Section ===== */}
        <section className="relative w-full bg-[#FFFFFF] z-0">
          <div className="px-8 py-12 max-w-[1240px] mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${selectedCategory || 'all'}-${selectedTag || 'all'}-${pageIndex}`}
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={containerVariants}
              >
                {filteredPosts.length === 0 ? (
                  <motion.div className="text-center py-12" variants={itemVariants}>
                    <h3 
                      className="text-[24px] leading-[32px] font-light text-[#141414] mb-4"
                      style={{ fontFamily: 'Test Sohne Breit, TestSohne, sans-serif' }}
                    >
                      No results found
                    </h3>
                    <p 
                      className="text-[16px] leading-[24px] text-[#7a7a7a] mb-6"
                      style={{ fontFamily: 'Test Sohne, sans-serif' }}
                    >
                      Try adjusting your filters or search terms
                    </p>
                    {(selectedCategory || selectedTag || searchQuery) && (
                      <button
                        onClick={() => {
                          setSelectedCategory(null);
                          setSelectedTag(null);
                          setSearchQuery("");
                          setPageIndex(0);
                        }}
                        className="inline-flex items-center px-8 py-3 bg-[#217598] text-white rounded-[24px] hover:bg-[#1a5f7a] transition-colors"
                        style={{ fontFamily: 'Test Sohne, sans-serif' }}
                      >
                        Clear all filters
                      </button>
                    )}
                  </motion.div>
                ) : (
                  <motion.div variants={itemVariants}>
                    <BlogPostsMobile posts={paginatedPosts} />
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>
                </div>
        </section>

        {/* ===== Mobile Pagination ===== */}
        {filteredPosts.length > 0 && filteredPageCount > 1 && (
          <section className="w-full flex items-center justify-center py-8">
            <div className="flex items-center gap-6">
              {/* Left Arrow */}
              <button
                type="button"
                aria-label="Previous page"
                onClick={goPrev}
                disabled={pageIndex === 0}
                className={`transition-opacity ${pageIndex === 0 ? "opacity-30 cursor-not-allowed grayscale" : "hover:opacity-80"}`}
              >
                <Image
                  src="/assets/images/arrow-left.png"
                  alt="Previous page"
                  width={20}
                  height={20}
                  className="w-5 h-5"
                />
              </button>

              {/* Page Counter */}
              <span 
                className="text-[16px] leading-[24px] text-[#141414] font-normal"
                style={{ fontFamily: "Test Sohne, sans-serif" }}
              >
                {pageIndex + 1} of {filteredPageCount}
              </span>

              {/* Right Arrow */}
              <button
                type="button"
                aria-label="Next page"
                onClick={goNext}
                disabled={pageIndex >= filteredPageCount - 1}
                className={`transition-opacity ${pageIndex >= filteredPageCount - 1 ? "opacity-30 cursor-not-allowed grayscale" : "hover:opacity-80"}`}
              >
                <Image
                  src="/assets/images/arrow-right.png"
                  alt="Next page"
                  width={20}
                  height={20}
                  className="w-5 h-5"
                />
              </button>
        </div>
          </section>
        )}

        {/* ===== CTA Section ===== */}
        <section className="relative z-10 min-h-[82vh] flex items-center justify-center text-white overflow-hidden">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src="/assets/videos/mask.mp4"
            autoPlay
            loop
            muted
            playsInline
          />
          <div className="absolute inset-0 bg-black/60" />
          
          <div className="relative z-10 w-full max-w-[1542px] mx-auto px-8">
            <CtaSectionMobile data={pf.ctaSection?.fields} />
          </div>
        </section>
      </main>
    </>
  );
}
