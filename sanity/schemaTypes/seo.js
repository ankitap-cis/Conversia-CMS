const SEO = {
    name: 'seo',
    title: 'SEO',
    type: 'object',
    fields: [
        {
            name: 'meta_title',
            title: 'Meta Title',
            type: 'string',
        },
        {
            name: 'meta_description',
            title: 'Meta Description',
            type: 'text',
        },
        {
            name: 'slug',
            title: 'Slug',
            type: 'slug',
            options: {
                source: 'title',
                maxLength: 96,
            },
        },
        {
            name: 'canonical_url',
            title: 'Canonical URL',
            type: 'url',
        },
        {
            name: 'robots',
            title: 'Robots Control',
            type: 'string',
            options: {
                list: [
                    { title: 'Index, Follow', value: 'index, follow' },
                    { title: 'No Index, Follow', value: 'noindex, follow' },
                ],
            },
        },
        {
            name: 'og_title',
            title: 'OG Title',
            type: 'string',
        },
        {
            name: 'og_description',
            title: 'OG Description',
            type: 'text',
        },
        {
            name: 'og_image',
            title: 'OG Image',
            type: 'image',
        },
        {
            name: 'schema_json',
            title: 'Schema JSON',
            type: 'text',
            rows: 10,
        },
    ],
}

export default SEO