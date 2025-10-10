"use client"; // needed so the page numbers/arrows can change the slice

import { useMemo, useState, useEffect, useCallback, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { motion, AnimatePresence } from "framer-motion";
import BlogPosts from "./BlogPosts";
import CtaSection from "../Home02/CtaSection";
import CtaSectionMobile from "../Home02/mobile/CtaSection.mobile"; // ensure this exists
import HeaderLight from "../Home02/HeaderLight";   //<-- added

/** Animation variants - matching Header.jsx patterns */
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.3,
      staggerChildren: 0.05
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

export default function Insights({ page }) {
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
  const [pageIndex, setPageIndex] = useState(0); // 0-based
  const pageCount = Math.max(1, Math.ceil(allPosts.length / pageSize));
  const pagePosts = useMemo(() => {
    const start = pageIndex * pageSize;
    return allPosts.slice(start, start + pageSize);
  }, [allPosts, pageIndex]);
  // Helper functions for data extraction
  const getPostCategories = (post) => {
    // categoriesList is an array of strings like ["Blogs"]
    const categories = post?.fields?.categoriesList || post?.fields?.categories || [];
    return Array.isArray(categories) ? categories : [];
  };

  const getPostTags = (post) => {
    // tagsList is an array of strings like ["AWS", "Generative AI"]
    const tags = post?.fields?.tagsList || post?.fields?.tags || [];
    return Array.isArray(tags) ? tags : [];
  };

  // Rich text to plain text converter (same as BlogPosts.jsx)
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
    // Ensure both values are strings before calling toLowerCase
    const string1 = typeof str1 === 'string' ? str1 : String(str1);
    const string2 = typeof str2 === 'string' ? str2 : String(str2);
    return string1.toLowerCase() === string2.toLowerCase();
  };

  // Normalize category labels to align singular/plural variants
  const normalizeCategory = (value) => {
    if (value == null) return '';
    const raw = typeof value === 'string' ? value : String(value);
    // Normalize common separators and whitespace, then lowercase
    const lower = raw
      .trim()
      .toLowerCase()
      .replace(/-/g, ' ')
      .replace(/\s+/g, ' ');

    // Map known synonyms/singular-plural variants
    const alias = {
      'case studies': 'case study',
      'case study': 'case study',
      'case-studies': 'case study',
    };

    if (alias[lower]) return alias[lower];
    return lower;
  };

  // Category-specific comparison using normalization
  const isSameCategory = (a, b) => {
    if (!a || !b) return false;
    return normalizeCategory(a) === normalizeCategory(b);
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
    
    // Ensure both title and excerpt are strings before concatenating
    const titleStr = typeof title === 'string' ? title : String(title || '');
    const excerptStr = typeof excerpt === 'string' ? excerpt : String(excerpt || '');
    
    return `${titleStr} ${excerptStr}`.toLowerCase();
  };

  // Single-selection state for filters
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedTag, setSelectedTag] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  
  // Search dropdown state
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [searchHistory, setSearchHistory] = useState([]);
  const searchInputRef = useRef(null);
  const searchDropdownRef = useRef(null);

  // Always react to URL parameters (q, category, tag) and clear them immediately
  useEffect(() => {
    const urlSearchQuery = searchParams.get('q');
    const urlCategoryQuery = searchParams.get('category');
    const urlTagQuery = searchParams.get('tag');

    if (!urlSearchQuery && !urlCategoryQuery && !urlTagQuery) return;

    // Apply URL-driven state
    if (urlSearchQuery) {
      setSearchQuery(urlSearchQuery);
      setDebouncedSearch(urlSearchQuery);
    }

    if (urlCategoryQuery) {
      const matchingCategory = categories.find(cat =>
        isSameCategory(cat.title, urlCategoryQuery) || isSameString(cat.slug, urlCategoryQuery)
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

    // Reset pagination for new inbound queries
    setPageIndex(0);

    // Clear URL so local interactions don't conflict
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

  // Handle search dropdown focus/blur
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        searchDropdownRef.current &&
        !searchDropdownRef.current.contains(event.target) &&
        searchInputRef.current &&
        !searchInputRef.current.contains(event.target)
      ) {
        setIsSearchFocused(false);
      }
    };

    const handleEscapeKey = (event) => {
      if (event.key === 'Escape') {
        setIsSearchFocused(false);
        searchInputRef.current?.blur();
      }
    };

    if (isSearchFocused) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscapeKey);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, [isSearchFocused]);

  // Debounced search effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);


  // Calculate filtered posts based on category, tag, and search
  const filteredPosts = useMemo(() => {
    let filtered = [...allPosts];

    // 1. Filter by category (if selected) - case insensitive
    if (selectedCategory) {
      filtered = filtered.filter(post => {
        const postCategories = getPostCategories(post);
        return postCategories.some(category => {
          // Ensure category is a string before comparison
          const categoryStr = typeof category === 'string' ? category : String(category || '');
          return isSameCategory(categoryStr, selectedCategory);
        });
      });
    }

    // 2. Filter by tag (if selected and valid for category) - case insensitive
    if (selectedTag) {
      filtered = filtered.filter(post => {
        const postTags = getPostTags(post);
        const hasMatch = postTags.some(tag => {
          // Ensure tag is a string before comparison
          const tagStr = typeof tag === 'string' ? tag : String(tag || '');
          return isSameString(tagStr, selectedTag);
        });
        if (hasMatch) {
        }
        return hasMatch;
      });
    }

    // 3. Filter by search query (if provided)
    if (debouncedSearch.trim()) {
      const searchLower = debouncedSearch.toLowerCase();
      filtered = filtered.filter(post => {
        const searchableContent = getSearchableContent(post);
        return searchableContent.includes(searchLower);
      });
    }

    return filtered;
  }, [allPosts, selectedCategory, selectedTag, debouncedSearch]);

  // Calculate available tags based on selected category (show all tags if no category selected)
  const availableTags = useMemo(() => {
    let tagsToReturn;
    
    // If no category selected, use the original tags from the page data
    if (!selectedCategory) {
      tagsToReturn = tags; // Use the original tags array
    } else {
      // If category selected, filter tags based on posts in that category - case insensitive
      const postsToCheck = allPosts.filter(post => {
        const postCategories = getPostCategories(post);
        return postCategories.some(category => {
          // Ensure category is a string before comparison
          const categoryStr = typeof category === 'string' ? category : String(category || '');
          return isSameCategory(categoryStr, selectedCategory);
        });
      });

      const tagSet = new Set();
      postsToCheck.forEach(post => {
        const postTags = getPostTags(post);
        postTags.forEach(tag => {
          if (tag) {
            // Convert to string and add to set
            const tagStr = typeof tag === 'string' ? tag : String(tag);
            tagSet.add(tagStr);
          }
        });
      });

      // Convert to the same format as the original tags for consistency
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

  // Update pagination based on filtered results
  const filteredPageCount = filteredPosts.length === 0 ? 0 : Math.max(1, Math.ceil(filteredPosts.length / pageSize));
  const currentFilteredPageIndex = Math.min(pageIndex, Math.max(0, filteredPageCount - 1));

  const paginatedPosts = useMemo(() => {
    const start = currentFilteredPageIndex * pageSize;
    return filteredPosts.slice(start, start + pageSize);
  }, [filteredPosts, currentFilteredPageIndex]);

  // console.log(paginatedPosts);

  
  const block1 = paginatedPosts.slice(0, 4);
  const block2 = paginatedPosts.slice(4, 8);
  const block3 = paginatedPosts.slice(8, 12);

  // Handler functions for filters
  const handleCategorySelect = useCallback((categorySlug) => {
    if (categorySlug === null) {
      // Deselect category
      setSelectedCategory(null);
    } else if (selectedCategory === categorySlug) {
      // Toggle off: clicking the same category that's already selected
      setSelectedCategory(null);
    } else {
      setSelectedCategory(categorySlug);
      // Clear tag if it's not valid for the new category
      if (selectedTag && categorySlug) {
        // We need to calculate if the current tag is valid for the new category - case insensitive
        const postsInCategory = allPosts.filter(post => {
          const postCategories = getPostCategories(post);
          return postCategories.some(category => {
            // Ensure category is a string before comparison
            const categoryStr = typeof category === 'string' ? category : String(category || '');
            return isSameCategory(categoryStr, categorySlug);
          });
        });
        
        const tagsInCategory = new Set();
        postsInCategory.forEach(post => {
          const postTags = getPostTags(post);
          postTags.forEach(tag => {
            if (tag) {
              // Convert to string and add lowercase to set
              const tagStr = typeof tag === 'string' ? tag : String(tag);
              tagsInCategory.add(tagStr.toLowerCase());
            }
          });
        });
        
        if (!tagsInCategory.has(selectedTag.toLowerCase())) {
          setSelectedTag(null);
        }
      }
    }
    // Reset pagination
    setPageIndex(0);
  }, [selectedCategory, selectedTag, allPosts]);

  const handleTagSelect = useCallback((tagSlug) => {
    if (tagSlug === null) {
      // Deselect tag
      setSelectedTag(null);
    } else if (selectedTag === tagSlug) {
      // Toggle off: clicking the same tag that's already selected
      setSelectedTag(null);
    } else {
      setSelectedTag(tagSlug);
    }
    // Reset pagination
    setPageIndex(0);
  }, [selectedTag]);

  const handleSearchChange = useCallback((event) => {
    setSearchQuery(event.target.value);
    // Reset pagination when search changes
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

  // Updated pagination handlers to use filtered results
  const goPrev = () => setPageIndex((p) => Math.max(0, p - 1));
  const goNext = () => setPageIndex((p) => Math.min(Math.max(0, filteredPageCount - 1), p + 1));
  const goTo = (n) => setPageIndex(Math.max(0, Math.min(n, Math.max(0, filteredPageCount - 1))));

  // Reset page index if it's beyond the filtered page count
  useEffect(() => {
    if (filteredPageCount > 0 && pageIndex >= filteredPageCount) {
      setPageIndex(Math.max(0, filteredPageCount - 1));
    }
  }, [filteredPageCount, pageIndex]);

  return (
    <>
      <HeaderLight /> {/* <-- added */}
      <main className="relative w-full bg-white text-[#141414] max-w-[1920px] mx-auto">
        {/* ===== HERO: video bg + heading/subheading + categories + tags/search ===== */}
        <section className="relative isolate w-full overflow-hidden">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src="/assets/videos/white.mp4"
            autoPlay
            loop
            muted
            playsInline
          />
          <div className="pointer-events-none absolute inset-0 bg-white/70" />

          <div className="relative z-10 w-full px-8 md:px-8 xl:px-[184px] pt-[160px] pb-12 md:pb-16">
            {/* Heading / Subheading */}
            <div className="w-full md:max-w-[786px] flex flex-col gap-[35px]">
              <h1
                className="text-[60px] leading-[135%] font-light tracking-[-0.01em]"
                style={{ fontFamily: "Test Sohne Breit, TestSohne, sans-serif" }}
              >
                {heading}
              </h1>

              {subheading && (
                <div
                  className="max-w-[534px] text-[18px] leading-[26px] font-[300]"
                  style={{ fontFamily: "Test Sohne, sans-serif" }}
                >
                  {documentToReactComponents(subheading)}
                </div>
              )}
            </div>

            {/* Category pills */}
            {categories.length > 0 && (
              <div
                className="mt-8 w-full md:w-[1004px] h-[69px] rounded-[380px] border border-[#F2F2F2] bg-white/30 backdrop-blur-[3.42px] p-1.5 overflow-hidden"
                style={{
                  boxShadow:
                    "inset 0 0.6px 3.5px rgba(0,0,0,0.15), 0 6.459px 14px rgba(0,0,0,0.10)",
                }}
              >
                <div className="grid grid-cols-4 gap-2 h-full">
                  <input
                    type="radio"
                    name="insights-category"
                    checked={!selectedCategory}
                    onChange={() => handleCategorySelect(null)}
                    className="sr-only"
                    aria-hidden="true"
                  />
                  {categories.map((c, i) => (
                    <label
                      key={c.id || c.slug || i}
                      className="flex items-center justify-center cursor-pointer"
                      onClick={(e) => {
                        e.preventDefault();
                        handleCategorySelect(c.slug || c.title);
                      }}
                    >
                      <input
                        type="radio"
                        name="insights-category"
                        value={c.slug || c.title}
                        checked={isSameString(selectedCategory, c.slug) || isSameString(selectedCategory, c.title)}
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
                            h-[57px] w-[247px] max-w-full flex items-center justify-center
                            rounded-[28.8px]
                            bg-white px-[14.4px]
                            border border-transparent shadow-none
                            transition-transform duration-500 ease-out
                            peer-checked:scale-[1.02]
                          "
                        >
                          <span
                            className="text-[18px] leading-[30px] font-normal transition-colors duration-500 ease-out"
                            style={{ fontFamily: 'Test Sohne Breit, TestSohne, sans-serif' }}
                          >
                            {c.title}
                          </span>
                        </span>
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Tags + Search */}
              <div className="mt-8 inline-flex items-start gap-[120px] w-full">
              <AnimatePresence mode="wait">
                <motion.div 
                  key={selectedCategory || 'all-categories'}
                  className="w-[1075px] flex flex-wrap items-start content-start gap-x-[24px] gap-y-[8px] min-h-[40px]"
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  variants={containerVariants}
                >
                  {/* Visible "All" tag option */}
                  <motion.label
                    className="cursor-pointer"
                    onClick={(e) => {
                      e.preventDefault();
                      handleTagSelect(null);
                    }}
                    variants={itemVariants}
                  >
                    <input
                      type="radio"
                      name="insights-tag"
                      value=""
                      checked={!selectedTag}
                      onChange={() => {}} // Disabled - handled by label click
                      className="peer sr-only"
                    />
                    <span className="inline-flex items-center h-[40px] group/tag peer font-[200] peer-checked:font-[400]">
                      <span
                        className="relative text-[18px] leading-[26px]"
                        style={{
                          fontFamily: "Test Sohne Breit, TestSohne, sans-serif",
                          color: "#141414",
                        }}
                      >
                        All
                        
                        {/* blue gradient underline (hover and active) */}
                        <span
                          className={`
                            pointer-events-none absolute left-0 bottom-[-2px]
                            h-[1px] w-full rounded-full origin-left
                            transition-transform duration-500 ease-out
                            ${!selectedTag ? 'scale-x-100' : 'scale-x-0 group-hover/tag:scale-x-100'}
                          `}
                          style={{
                            background:
                              "linear-gradient(268deg,#CBDDE6 1.48%, #78B8D3 98.53%)",
                          }}
                        />
                      </span>
                    </span>
                  </motion.label>
                  
                  {availableTags.length > 0
                    ? availableTags.map((t, i) => (
                        <motion.label
                          key={t.id || t.slug || i}
                          className="cursor-pointer"
                          onClick={(e) => {
                            e.preventDefault();
                            handleTagSelect(t.title);
                          }}
                          variants={itemVariants}
                        >
                        <input
                          type="radio"
                          name="insights-tag"
                          value={t.title}
                            checked={isSameString(selectedTag, t.title)}
                            onChange={() => {}} // Disabled - handled by label click
                          className="peer sr-only"
                        />
                        <span className="inline-flex items-center h-[40px] group/tag peer font-[200] peer-checked:font-[400]">
                          <span
                            className="relative text-[18px] leading-[26px]"
                            style={{
                              fontFamily: "Test Sohne Breit, TestSohne, sans-serif",
                              color: "#141414",
                            }}
                          >
                            {t.title}
                            
                            {/* blue gradient underline (hover and active) */}
                            <span
                              className={`
                                pointer-events-none absolute left-0 bottom-[-2px]
                                h-[1px] w-full rounded-full origin-left
                                transition-transform duration-500 ease-out
                                ${isSameString(selectedTag, t.title) ? 'scale-x-100' : 'scale-x-0 group-hover/tag:scale-x-100'}
                              `}
                              style={{
                                background:
                                  "linear-gradient(268deg,#CBDDE6 1.48%, #78B8D3 98.53%)",
                              }}
                            />
                          </span>
                        </span>
                      </motion.label>
                      ))
                    : null}
                  </motion.div>
                </AnimatePresence>

              {/* Search input - always visible with dropdown */}
              <div className="relative">
                <div
                  className="w-[291px] h-[54px] flex items-center justify-between px-[14px] py-[12px] border-b-2 border-black"
                  role="search"
                >
                  <input
                    ref={searchInputRef}
                    type="text"
                    placeholder="Search"
                    aria-label="Search"
                    value={searchQuery}
                    onChange={handleSearchChange}
                    onFocus={handleSearchFocus}
                    className="flex-1 bg-transparent font-[400] outline-none text-[18px] leading-[150%] text-black placeholder:text-black"
                    style={{ fontFamily: "TestSohne, sans-serif", color: "#000" }}
                  />
                  {searchQuery ? (
                    <button
                      onClick={clearSearch}
                      className="inline-flex items-center justify-center w-6 h-6 shrink-0 hover:opacity-70 transition-opacity"
                      aria-label="Clear search"
                      type="button"
                    >
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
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
                  <span className="inline-flex items-center justify-center w-6 h-6 shrink-0">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 18 18"
                      fill="none"
                    >
                      <path
                        d="M13.893 13.92L16.973 17M16 8.5C16 10.4891 15.2098 12.3968 13.8033 13.8033C12.3968 15.2098 10.4891 16 8.5 16C6.51088 16 4.60322 15.2098 3.1967 13.8033C1.79018 12.3968 1 10.4891 1 8.5C1 6.51088 1.79018 4.60322 3.1967 3.1967C4.60322 1.79018 6.51088 1 8.5 1C10.4891 1 12.3968 1.79018 13.8033 3.1967C15.2098 4.60322 16 6.51088 16 8.5Z"
                        stroke="black"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  )}
                </div>

                {/* Search History Dropdown */}
                {isSearchFocused && searchHistory.length > 0 && (
                  <div
                    ref={searchDropdownRef}
                    className="absolute top-full left-0 right-0 z-50 mt-1 bg-white border border-[#E5E5E5] rounded-[8px] shadow-[0_8px_24px_rgba(0,0,0,0.12)] overflow-hidden"
                  >
                    <div className="py-2">
                      {searchHistory.slice(0, 4).map((term, i) => (
                        <button
                          key={`${term}-${i}`}
                          type="button"
                          onClick={() => handleSearchHistorySelect(term)}
                          className="w-full px-8 py-2 text-left hover:bg-[#F8F8F8] transition-colors group flex items-center gap-3"
                        >
                          <svg
                            width="16"
                            height="16"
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
        </section>

        {/* ===== Blog Posts Section (12 posts / page: 3 × 4) ===== */}
        <section id="insights-sections" className="relative w-full bg-[#FFFFFF]">
          <div className="px-8 md:px-8 xl:px-[184px] py-[80px] max-w-[1920px] mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${selectedCategory || 'all'}-${selectedTag || 'all'}-${pageIndex}`}
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={containerVariants}
                className="flex flex-col space-y-[120px]"
              >
                {filteredPosts.length === 0 ? (
                  <motion.div className="text-center py-20" variants={itemVariants}>
                    <h3 
                      className="text-[32px] leading-[40px] font-light text-[#141414] mb-4"
                      style={{ fontFamily: 'Test Sohne Breit, TestSohne, sans-serif' }}
                    >
                      No results found
                    </h3>
                    <p 
                      className="text-[16px] leading-[26px] text-[#7a7a7a] mb-8"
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
                  <>
                    {block1.length > 0 && (
                      <motion.div variants={itemVariants}>
                        <BlogPosts posts={block1} />
                      </motion.div>
                    )}
                    {block2.length > 0 && (
                      <motion.div variants={itemVariants}>
                        <BlogPosts posts={block2} />
                      </motion.div>
                    )}
                    {block3.length > 0 && (
                      <motion.div variants={itemVariants}>
                        <BlogPosts posts={block3} />
                      </motion.div>
                    )}
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* ===== Pagination Section (functional, same UI) ===== */}
        {filteredPosts.length > 0 && filteredPageCount > 1 && (
        <section className="w-full flex items-center justify-center py-12">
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
                width={24}
                height={24}
                className="w-6 h-6"
              />
            </button>

            {/* Page numbers */}
            <div className="flex items-center gap-6 text-[16px] font-normal">
              {Array.from({ length: filteredPageCount }, (_, i) => i + 1).map((num, idx) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => goTo(idx)}
                  className={`transition-colors ${
                    idx === pageIndex
                      ? "text-[#217598] font-semibold"
                      : "text-[#141414] hover:text-[#217598]"
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>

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
                width={24}
                height={24}
                className="w-6 h-6"
              />
            </button>
          </div>
        </section>
        )}

        {/* ===== CTA Section (with background) ===== */}
        <section className="relative z-10 min-h-[82vh] flex items-center justify-center text-white overflow-hidden">
          {/* Background video */}
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src="/assets/videos/mask.mp4"
            autoPlay
            loop
            muted
            playsInline
          />
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/60" />

          {/* Content */}
          <div className="relative min-h-[82vh] flex items-center justify-center z-10 w-full">
            <div className="hidden md:block">
              <CtaSection data={pf.ctaSection?.fields} />
            </div>
            <div className="block md:hidden">
              <CtaSectionMobile data={pf.ctaSection?.fields} />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
