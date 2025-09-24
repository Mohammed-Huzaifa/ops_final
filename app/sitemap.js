export default function sitemap() {
    const url = process.env.NEXT_PUBLIC_BASE_URL;
    return [
        {
            url: url,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 1,
        },
        {
            url: url + "/privacy-policy",
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.5,
        },
        {
            url: url + "/terms-of-use",
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.5,
        },

    ];
}
